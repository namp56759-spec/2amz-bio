import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";

const EXCLUDED_DIRS = new Set([
  "node_modules",
  "dist",
  ".git",
  ".agents",
  ".aistudio",
  ".vscode",
  ".next",
  ".cache",
  "coverage",
  "tmp",
]);

const EXCLUDED_FILE_NAMES = new Set([
  ".DS_Store",
  "Thumbs.db",
  "bun.lock",
]);

const EXCLUDED_EXTENSIONS = new Set([".zip", ".tar", ".gz", ".tgz"]);

const CRC32_TABLE = (() => {
  const table = new Uint32Array(256);
  for (let i = 0; i < 256; i++) {
    let c = i;
    for (let k = 0; k < 8; k++) {
      c = (c & 1) !== 0 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    }
    table[i] = c >>> 0;
  }
  return table;
})();

function crc32(buf: Buffer): number {
  let crc = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    crc = CRC32_TABLE[(crc ^ buf[i]) & 0xff] ^ (crc >>> 8);
  }
  return (crc ^ 0xffffffff) >>> 0;
}

function toDosDateTime(date: Date): { dosTime: number; dosDate: number } {
  const year = Math.max(1980, Math.min(2107, date.getFullYear()));
  const month = date.getMonth() + 1;
  const day = date.getDate();
  const hours = date.getHours();
  const minutes = date.getMinutes();
  const seconds = Math.floor(date.getSeconds() / 2);

  const dosTime = ((hours & 0x1f) << 11) | ((minutes & 0x3f) << 5) | (seconds & 0x1f);
  const dosDate = (((year - 1980) & 0x7f) << 9) | ((month & 0x0f) << 5) | (day & 0x1f);
  return { dosTime, dosDate };
}

function shouldIncludeFile(fileName: string): boolean {
  if (EXCLUDED_FILE_NAMES.has(fileName)) return false;
  if (fileName.startsWith(".env") && fileName !== ".env.example") return false;
  const ext = path.extname(fileName).toLowerCase();
  if (EXCLUDED_EXTENSIONS.has(ext)) return false;
  return true;
}

interface CollectedFile {
  archivePath: string;
  absPath: string;
  mtime: Date;
}

function collectFiles(rootDir: string, currentDir: string, prefix: string, out: CollectedFile[]): void {
  const entries = fs.readdirSync(currentDir, { withFileTypes: true });
  entries.sort((a, b) => a.name.localeCompare(b.name));

  for (const entry of entries) {
    if (entry.isSymbolicLink()) continue;

    const absPath = path.resolve(currentDir, entry.name);
    if (!absPath.startsWith(rootDir + path.sep)) continue;

    if (entry.isDirectory()) {
      if (EXCLUDED_DIRS.has(entry.name)) continue;
      collectFiles(rootDir, absPath, prefix, out);
    } else if (entry.isFile()) {
      if (!shouldIncludeFile(entry.name)) continue;
      const relPath = path.relative(rootDir, absPath).split(path.sep).join("/");
      const stat = fs.statSync(absPath);
      out.push({
        archivePath: `${prefix}/${relPath}`,
        absPath,
        mtime: stat.mtime,
      });
    }
  }
}

export interface SourceZipResult {
  buffer: Buffer;
  fileCount: number;
}

export function buildSourceZipArchive(rootDir: string, rootFolderName = "2amz-bio"): SourceZipResult {
  const resolvedRoot = path.resolve(rootDir);
  const files: CollectedFile[] = [];
  collectFiles(resolvedRoot, resolvedRoot, rootFolderName, files);

  const localChunks: Buffer[] = [];
  const centralChunks: Buffer[] = [];
  let offset = 0;

  for (const file of files) {
    const rawData = fs.readFileSync(file.absPath);
    const crc = crc32(rawData);
    const deflated = zlib.deflateRawSync(rawData, { level: 6 });

    const useDeflate = deflated.length < rawData.length;
    const compressionMethod = useDeflate ? 8 : 0;
    const payload = useDeflate ? deflated : rawData;

    const nameBuf = Buffer.from(file.archivePath, "utf8");
    const { dosTime, dosDate } = toDosDateTime(file.mtime);
    const flags = 0x0800; // UTF-8 filename encoding

    // Local File Header (30 bytes + filename)
    const localHeader = Buffer.alloc(30);
    localHeader.writeUInt32LE(0x04034b50, 0);
    localHeader.writeUInt16LE(20, 4); // version needed: 2.0
    localHeader.writeUInt16LE(flags, 6);
    localHeader.writeUInt16LE(compressionMethod, 8);
    localHeader.writeUInt16LE(dosTime, 10);
    localHeader.writeUInt16LE(dosDate, 12);
    localHeader.writeUInt32LE(crc, 14);
    localHeader.writeUInt32LE(payload.length, 18);
    localHeader.writeUInt32LE(rawData.length, 22);
    localHeader.writeUInt16LE(nameBuf.length, 26);
    localHeader.writeUInt16LE(0, 28); // extra field length

    localChunks.push(localHeader, nameBuf, payload);

    // Central Directory File Header (46 bytes + filename)
    const centralHeader = Buffer.alloc(46);
    centralHeader.writeUInt32LE(0x02014b50, 0);
    centralHeader.writeUInt16LE(0x0314, 4); // version made by: Unix, 2.0
    centralHeader.writeUInt16LE(20, 6); // version needed: 2.0
    centralHeader.writeUInt16LE(flags, 8);
    centralHeader.writeUInt16LE(compressionMethod, 10);
    centralHeader.writeUInt16LE(dosTime, 12);
    centralHeader.writeUInt16LE(dosDate, 14);
    centralHeader.writeUInt32LE(crc, 16);
    centralHeader.writeUInt32LE(payload.length, 20);
    centralHeader.writeUInt32LE(rawData.length, 24);
    centralHeader.writeUInt16LE(nameBuf.length, 28);
    centralHeader.writeUInt16LE(0, 30); // extra length
    centralHeader.writeUInt16LE(0, 32); // comment length
    centralHeader.writeUInt16LE(0, 34); // disk number start
    centralHeader.writeUInt16LE(0, 36); // internal file attrs
    centralHeader.writeUInt32LE((0o100644 << 16) >>> 0, 38); // external file attrs
    centralHeader.writeUInt32LE(offset, 42); // relative offset of local header

    centralChunks.push(centralHeader, nameBuf);

    offset += localHeader.length + nameBuf.length + payload.length;
  }

  const centralDirBuffer = Buffer.concat(centralChunks);
  const eocd = Buffer.alloc(22);
  eocd.writeUInt32LE(0x06054b50, 0);
  eocd.writeUInt16LE(0, 4);
  eocd.writeUInt16LE(0, 6);
  eocd.writeUInt16LE(files.length, 8);
  eocd.writeUInt16LE(files.length, 10);
  eocd.writeUInt32LE(centralDirBuffer.length, 12);
  eocd.writeUInt32LE(offset, 16);
  eocd.writeUInt16LE(0, 20);

  return {
    buffer: Buffer.concat([...localChunks, centralDirBuffer, eocd]),
    fileCount: files.length,
  };
}
