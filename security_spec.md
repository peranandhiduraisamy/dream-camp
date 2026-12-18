# Security Specification — Dream Adventure Camp

## 1. Data Invariants
1. **Identity Isolation**: Every `CampRegistration` and `UserProfile` document is strictly owned by `request.auth.uid` (`userId == request.auth.uid` or `uid == request.auth.uid`). No unauthenticated user may read or write any document.
2. **Email Verification Mandate**: All standard writes require `request.auth.token.email_verified == true`.
3. **PII Isolation**: Registration records contain sensitive PII (`mobileNumber`, `email`, `address`, `emergencyContactNumber`, `medicalConditions`). Both `get` and `list` are restricted to `resource.data.userId == request.auth.uid` or verified `isAdmin()`.
4. **Workflow & Terminal State Locking**: New registrations MUST be created with `status == 'pending'`. Campers may only transition their own `pending` booking to `cancelled` (updating only `['status', 'updatedAt']`). Once `confirmed` or `cancelled`, campers cannot mutate the record; only verified admins may transition status between `pending`, `confirmed`, and `cancelled`.
5. **Temporal Integrity & Immutability**: `createdAt` must equal `request.time` on creation and remain immutable on update. `updatedAt` must equal `request.time` on both creation and update. `userId` is immutable after creation.
6. **Strict Schema & Bounds**: Unknown shadow fields are rejected via `keys().hasAll(...)` and `keys().hasOnly(...)` on create, and `affectedKeys().hasOnly(...)` on update. Every string has explicit `.size()` bounds, `selectedActivities` is bounded to `1..10` items from the exact allowlist of 10 camp activities, and `numberOfParticipants` is an integer in `[1, 50]`.

## 2. The "Dirty Dozen" Adversarial Payloads (Must All Yield PERMISSION_DENIED)
1. **Unauthenticated Create**: Creating `/registrations/reg_01` with `auth == null`.
2. **Unverified Email Create**: Creating `/registrations/reg_02` with `email_verified: false`.
3. **Identity Spoofing**: User `alice` creating `/registrations/reg_03` with `userId: "bob"`.
4. **Status Escalation on Create**: User `alice` creating `/registrations/reg_04` with `status: "confirmed"`.
5. **Shadow / Ghost Field Injection**: Creating `/registrations/reg_05` with an extra field `isVip: true` or `role: "admin"`.
6. **Client Timestamp Forgery**: Creating `/registrations/reg_06` with `createdAt` set to a past client timestamp instead of `request.time`.
7. **Consent Bypass**: Creating `/registrations/reg_07` with `termsAccepted: false` or `privacyAccepted: false`.
8. **Activity Allowlist Poisoning**: Creating `/registrations/reg_08` with `selectedActivities: ["Skydiving"]` or empty `[]`.
9. **Resource Exhaustion / ID Poisoning**: Creating `/registrations/invalid$id` or passing a 2KB string in `fullName` or `address`.
10. **PII Blanket Read / Cross-User List**: User `alice` running `getDoc` on Bob's registration or `list` without `where('userId', '==', 'alice')`.
11. **Terminal State Mutation**: User `alice` updating a `confirmed` or `cancelled` registration back to `pending` or modifying `numberOfParticipants`.
12. **Admin Email Spoofing**: Unverified user with `email: "jayasria44@gmail.com"` and `email_verified: false` attempting admin list/update, or non-admin attempting to write `/admins/alice`.
