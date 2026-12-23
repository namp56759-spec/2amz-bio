# Firestore Security Specification (Phase 0 TDD)

## 1. Data Invariants
1. Every document in `/users/{userId}` belongs strictly to the authenticated, email-verified user whose `request.auth.uid == userId`.
2. `userId` must match `^[a-zA-Z0-9_\-]+$` and be at most 128 characters.
3. No user may list `/users` (`allow list: if false`) or read/write another user's `/users/{otherUid}` document.
4. `uid` and `createdAt` are immutable after creation; `createdAt` (on create) and `updatedAt` (on create/update) must equal `request.time`.
5. No shadow/ghost fields may be injected (`keys().hasOnly(...)` on create, `affectedKeys().hasOnly(...)` on update).
6. Numeric fields (`xp`, `gems`, `streak`, `hearts`, `correctQuizCount`, `totalFocusedSeconds`) must be bounded integers within safe ranges.
7. Array fields (`completedLessons`, `discoveredCards`, `ownedShopItems`) are strictly bounded in size (`<= 32`, `<= 128`, `<= 64`) and validated for string element types.
8. Map field `equippedShop` strictly allows only the 7 cosmetic slot keys (`suit`, `trail`, `hat`, `pet`, `planetRing`, `planetAura`, `planetMoon`), each a string `<= 32` chars.

## 2. The "Dirty Dozen" Adversarial Payloads (Must All Fail with PERMISSION_DENIED)
1. **Unauthenticated Read**: `get(/users/user123)` with `auth = null`.
2. **Cross-User Read**: `get(/users/victimUid)` signed in as `attackerUid`.
3. **Collection Scrape (`list`)**: `list(/users)` signed in as any user.
4. **UID Spoofing on Create**: `set(/users/attackerUid, { uid: "victimUid", ... })`.
5. **Unverified Email Write**: `set(/users/user123, { ... })` with `token.email_verified = false`.
6. **Shadow / Ghost Field Injection (Privilege Escalation)**: `set(/users/user123, { ..., isAdmin: true, role: "admin" })`.
7. **Timestamp Forgery on Create**: `set(/users/user123, { ..., createdAt: "2020-01-01T00:00:00Z" })`.
8. **Immutable Field Mutation (`uid` / `createdAt`)**: `update(/users/user123, { uid: "other", createdAt: request.time })`.
9. **Path ID Poisoning**: `set(/users/${'a'.repeat(500)}, { ... })` or invalid characters in `{userId}`.
10. **Array Overflow / Denial of Wallet**: `update(/users/user123, { completedLessons: [...40 strings] })`.
11. **Value Type Poisoning**: `update(/users/user123, { xp: "999999", hearts: 999, lang: "fr" })`.
12. **Client-Side Delete Attempt**: `delete(/users/user123)` by user or attacker.
