import { initializeApp, getApps, getApp } from 'firebase/app';
import {
  getAuth,
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  type User,
} from 'firebase/auth';
import {
  getFirestore,
  doc,
  getDoc,
  getDocFromServer,
  setDoc,
  updateDoc,
  serverTimestamp,
} from 'firebase/firestore';
import firebaseConfig from '../firebase-applet-config.json';

const app = getApps().length ? getApp() : initializeApp(firebaseConfig);
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: 'select_account' });

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo: {
      providerId?: string | null;
      displayName?: string | null;
      email?: string | null;
      photoUrl?: string | null;
    }[];
  };
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null
): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo:
        auth.currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          displayName: provider.displayName,
          email: provider.email,
          photoUrl: provider.photoURL,
        })) || [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

async function testConnection() {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if (
      error instanceof Error &&
      error.message.includes('the client is offline')
    ) {
      console.error('Please check your Firebase configuration.');
    }
  }
}

if (typeof window !== 'undefined') {
  testConnection();
}

export interface BioEquippedShop {
  suit: string;
  trail: string;
  hat: string;
  pet: string;
  planetRing: string;
  planetAura: string;
  planetMoon: string;
}

export interface BioProgressPayload {
  lang: 'vi' | 'en';
  xp: number;
  gems: number;
  streak: number;
  hearts: number;
  completedLessons: string[];
  discoveredCards: string[];
  correctQuizCount: number;
  totalFocusedSeconds: number;
  ownedShopItems?: string[];
  equippedShop?: Partial<BioEquippedShop>;
}

export interface BioUserSummary {
  uid: string;
  displayName: string;
  email: string | null;
  photoURL: string | null;
  emailVerified: boolean;
}

const DEFAULT_EQUIPPED_SHOP: BioEquippedShop = {
  suit: '',
  trail: '',
  hat: '',
  pet: '',
  planetRing: '',
  planetAura: '',
  planetMoon: '',
};

function sanitizeEquippedShop(raw: unknown): BioEquippedShop {
  const src = raw && typeof raw === 'object' ? (raw as Record<string, unknown>) : {};
  const clean = (k: keyof BioEquippedShop) =>
    typeof src[k] === 'string' ? src[k].trim().slice(0, 32) : '';
  return {
    suit: clean('suit'),
    trail: clean('trail'),
    hat: clean('hat'),
    pet: clean('pet'),
    planetRing: clean('planetRing'),
    planetAura: clean('planetAura'),
    planetMoon: clean('planetMoon'),
  };
}

function sanitizeOwnedShopItems(raw: unknown): string[] {
  if (!Array.isArray(raw)) return [];
  return Array.from(
    new Set(raw.filter((x): x is string => typeof x === 'string' && x.trim().length > 0))
  )
    .map((x) => x.trim().slice(0, 32))
    .slice(0, 64);
}

function sanitizeProgress(uid: string, displayName: string, data: BioProgressPayload) {
  const safeName = (displayName || '2AMZ Bio Learner').trim().slice(0, 120) || '2AMZ Bio Learner';
  const safeLang: 'vi' | 'en' = data.lang === 'en' ? 'en' : 'vi';
  const clampInt = (v: unknown, min: number, max: number) => {
    const n = typeof v === 'number' && Number.isFinite(v) ? Math.floor(v) : min;
    return Math.max(min, Math.min(max, n));
  };
  const safeCompleted = Array.isArray(data.completedLessons)
    ? Array.from(new Set(data.completedLessons.filter((x): x is string => typeof x === 'string' && x.length > 0)))
        .map((x) => x.slice(0, 32))
        .slice(0, 32)
    : [];
  const safeCards = Array.isArray(data.discoveredCards)
    ? Array.from(new Set(data.discoveredCards.filter((x): x is string => typeof x === 'string' && x.length > 0)))
        .map((x) => x.slice(0, 64))
        .slice(0, 128)
    : [];
  const safeOwnedShop = sanitizeOwnedShopItems(data.ownedShopItems);
  const safeEquippedShop = sanitizeEquippedShop(data.equippedShop);

  return {
    uid,
    displayName: safeName,
    lang: safeLang,
    xp: clampInt(data.xp, 0, 10000000),
    gems: clampInt(data.gems, 0, 10000000),
    streak: clampInt(data.streak, 1, 100000),
    hearts: clampInt(data.hearts, 0, 5),
    completedLessons: safeCompleted,
    discoveredCards: safeCards,
    correctQuizCount: clampInt(data.correctQuizCount, 0, 1000000),
    totalFocusedSeconds: clampInt(data.totalFocusedSeconds, 0, 100000000),
    ownedShopItems: safeOwnedShop,
    equippedShop: safeEquippedShop,
  };
}

function toSummary(user: User | null): BioUserSummary | null {
  if (!user) return null;
  return {
    uid: user.uid,
    displayName: user.displayName || user.email?.split('@')[0] || '2AMZ Bio Learner',
    email: user.email,
    photoURL: user.photoURL,
    emailVerified: user.emailVerified,
  };
}

let currentUser: User | null = null;
let authReady = false;
let syncTimer: number | null = null;
let lastSyncedHash = '';

function hashProgress(p: ReturnType<typeof sanitizeProgress>) {
  return JSON.stringify(p);
}

async function loadOrInitUserProgress(
  user: User,
  localFallback: BioProgressPayload
): Promise<BioProgressPayload | null> {
  if (!user.emailVerified) return null;
  const docPath = `users/${user.uid}`;
  const ref = doc(db, 'users', user.uid);

  let snap;
  try {
    snap = await getDoc(ref);
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, docPath);
  }

  const displayName = user.displayName || user.email?.split('@')[0] || '2AMZ Bio Learner';

  if (snap.exists()) {
    const cloud = snap.data() as Record<string, unknown>;
    const cloudOwned = sanitizeOwnedShopItems(cloud.ownedShopItems);
    const localOwned = sanitizeOwnedShopItems(localFallback.ownedShopItems);
    const mergedOwned = Array.from(new Set([...cloudOwned, ...localOwned])).slice(0, 64);

    const cloudEquipped = sanitizeEquippedShop(cloud.equippedShop);
    const localEquipped = sanitizeEquippedShop(localFallback.equippedShop);
    const mergedEquipped: BioEquippedShop = { ...DEFAULT_EQUIPPED_SHOP };
    (Object.keys(DEFAULT_EQUIPPED_SHOP) as (keyof BioEquippedShop)[]).forEach((slot) => {
      mergedEquipped[slot] =
        localOwned.length > 0
          ? localEquipped[slot] || cloudEquipped[slot] || ''
          : cloudEquipped[slot] || localEquipped[slot] || '';
    });

    const cloudGems =
      typeof cloud.gems === 'number' && Number.isFinite(cloud.gems) ? Math.max(0, Math.floor(cloud.gems)) : 500;
    const localGems =
      typeof localFallback.gems === 'number' && Number.isFinite(localFallback.gems)
        ? Math.max(0, Math.floor(localFallback.gems))
        : 500;
    const localUntouched =
      (localFallback.xp || 0) === 0 &&
      (localFallback.completedLessons || []).length === 0 &&
      localOwned.length === 0 &&
      localGems === 500;
    const mergedGems = localUntouched
      ? cloudGems
      : cloudOwned.length > localOwned.length
        ? cloudGems
        : localOwned.length > cloudOwned.length
          ? localGems
          : Math.max(cloudGems, localGems);

    const merged: BioProgressPayload = {
      lang: cloud.lang === 'en' ? 'en' : localFallback.lang === 'en' ? 'en' : 'vi',
      xp: Math.max(Number(cloud.xp) || 0, localFallback.xp || 0),
      gems: mergedGems,
      streak: Math.max(Number(cloud.streak) || 1, localFallback.streak || 1),
      hearts: typeof cloud.hearts === 'number' ? Math.max(0, Math.min(5, cloud.hearts)) : localFallback.hearts,
      completedLessons: Array.from(
        new Set([
          ...(Array.isArray(cloud.completedLessons) ? cloud.completedLessons.filter((x): x is string => typeof x === 'string') : []),
          ...(localFallback.completedLessons || []),
        ])
      ).slice(0, 32),
      discoveredCards: Array.from(
        new Set([
          ...(Array.isArray(cloud.discoveredCards) ? cloud.discoveredCards.filter((x): x is string => typeof x === 'string') : []),
          ...(localFallback.discoveredCards || []),
        ])
      ).slice(0, 128),
      correctQuizCount: Math.max(Number(cloud.correctQuizCount) || 0, localFallback.correctQuizCount || 0),
      totalFocusedSeconds: Math.max(Number(cloud.totalFocusedSeconds) || 0, localFallback.totalFocusedSeconds || 0),
      ownedShopItems: mergedOwned,
      equippedShop: mergedEquipped,
    };

    const sanitized = sanitizeProgress(user.uid, displayName, merged);
    const cloudSanitized = sanitizeProgress(user.uid, String(cloud.displayName || displayName), {
      lang: cloud.lang === 'en' ? 'en' : 'vi',
      xp: Number(cloud.xp) || 0,
      gems: Number(cloud.gems) || 0,
      streak: Number(cloud.streak) || 1,
      hearts: Number(cloud.hearts) ?? 5,
      completedLessons: Array.isArray(cloud.completedLessons) ? (cloud.completedLessons as string[]) : [],
      discoveredCards: Array.isArray(cloud.discoveredCards) ? (cloud.discoveredCards as string[]) : [],
      correctQuizCount: Number(cloud.correctQuizCount) || 0,
      totalFocusedSeconds: Number(cloud.totalFocusedSeconds) || 0,
      ownedShopItems: cloudOwned,
      equippedShop: cloudEquipped,
    });

    const nextHash = hashProgress(sanitized);
    lastSyncedHash = cloud.ownedShopItems && cloud.equippedShop ? hashProgress(cloudSanitized) : '';

    if (nextHash !== lastSyncedHash) {
      const { uid: _uid, ...updatePayload } = sanitized;
      try {
        await updateDoc(ref, {
          ...updatePayload,
          updatedAt: serverTimestamp(),
        });
        lastSyncedHash = nextHash;
      } catch (error) {
        handleFirestoreError(error, OperationType.UPDATE, docPath);
      }
    }
    return merged;
  }

  const initial = sanitizeProgress(user.uid, displayName, localFallback);
  try {
    await setDoc(ref, {
      ...initial,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    lastSyncedHash = hashProgress(initial);
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, docPath);
  }
  return {
    lang: initial.lang,
    xp: initial.xp,
    gems: initial.gems,
    streak: initial.streak,
    hearts: initial.hearts,
    completedLessons: initial.completedLessons,
    discoveredCards: initial.discoveredCards,
    correctQuizCount: initial.correctQuizCount,
    totalFocusedSeconds: initial.totalFocusedSeconds,
    ownedShopItems: initial.ownedShopItems,
    equippedShop: initial.equippedShop,
  };
}

function scheduleProgressSync(data: BioProgressPayload) {
  if (!authReady || !currentUser || !currentUser.emailVerified) return;
  const user = currentUser;
  const displayName = user.displayName || user.email?.split('@')[0] || '2AMZ Bio Learner';
  const sanitized = sanitizeProgress(user.uid, displayName, data);
  const nextHash = hashProgress(sanitized);
  if (nextHash === lastSyncedHash) return;

  if (syncTimer !== null) {
    window.clearTimeout(syncTimer);
  }
  syncTimer = window.setTimeout(async () => {
    syncTimer = null;
    if (!currentUser || currentUser.uid !== user.uid || !currentUser.emailVerified) return;
    const docPath = `users/${user.uid}`;
    const ref = doc(db, 'users', user.uid);
    const { uid: _uid, ...updatePayload } = sanitized;
    try {
      await updateDoc(ref, {
        ...updatePayload,
        updatedAt: serverTimestamp(),
      });
      lastSyncedHash = nextHash;
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, docPath);
    }
  }, 1200);
}

type AuthListener = (info: { authReady: boolean; user: BioUserSummary | null }) => void;
const listeners = new Set<AuthListener>();

onAuthStateChanged(auth, (user) => {
  currentUser = user;
  authReady = true;
  if (!user) {
    lastSyncedHash = '';
  }
  const summary = toSummary(user);
  listeners.forEach((cb) => cb({ authReady: true, user: summary }));
});

export const bioFirebaseApi = {
  isReady: () => authReady,
  getUser: () => toSummary(currentUser),
  subscribeAuth(cb: AuthListener) {
    listeners.add(cb);
    if (authReady) {
      cb({ authReady: true, user: toSummary(currentUser) });
    }
    return () => {
      listeners.delete(cb);
    };
  },
  async signInWithGoogle() {
    const cred = await signInWithPopup(auth, googleProvider);
    return toSummary(cred.user);
  },
  async signOutUser() {
    if (syncTimer !== null) {
      window.clearTimeout(syncTimer);
      syncTimer = null;
    }
    lastSyncedHash = '';
    await signOut(auth);
  },
  async syncOnLogin(localFallback: BioProgressPayload) {
    if (!authReady || !currentUser) return null;
    return loadOrInitUserProgress(currentUser, localFallback);
  },
  scheduleSync(data: BioProgressPayload) {
    scheduleProgressSync(data);
  },
};

declare global {
  interface Window {
    BIO_FIREBASE?: typeof bioFirebaseApi;
  }
}

window.BIO_FIREBASE = bioFirebaseApi;
