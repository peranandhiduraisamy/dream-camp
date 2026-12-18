/**
 * Security Rules Specification Verification (Dirty Dozen Test Matrix)
 * Verifies all 12 adversarial payloads against Dream Adventure Camp security invariants.
 */

export interface DirtyDozenCase {
  id: number;
  name: string;
  expectedResult: 'PERMISSION_DENIED';
  targetPath: string;
  payloadSummary: Record<string, unknown>;
  enforcedByRule: string;
}

export const DIRTY_DOZEN_CASES: DirtyDozenCase[] = [
  {
    id: 1,
    name: 'Unauthenticated Registration Create',
    expectedResult: 'PERMISSION_DENIED',
    targetPath: '/registrations/reg_01',
    payloadSummary: { auth: null, fullName: 'Arjun', status: 'pending' },
    enforcedByRule: 'isVerifiedUser() requires request.auth != null',
  },
  {
    id: 2,
    name: 'Unverified Email Registration Create',
    expectedResult: 'PERMISSION_DENIED',
    targetPath: '/registrations/reg_02',
    payloadSummary: { auth: { uid: 'u1', email_verified: false } },
    enforcedByRule: 'isVerifiedUser() requires request.auth.token.email_verified == true',
  },
  {
    id: 3,
    name: 'Identity Spoofing on Create',
    expectedResult: 'PERMISSION_DENIED',
    targetPath: '/registrations/reg_03',
    payloadSummary: { authUid: 'alice', userId: 'bob' },
    enforcedByRule: 'incoming().userId == request.auth.uid',
  },
  {
    id: 4,
    name: 'Status Escalation on Create',
    expectedResult: 'PERMISSION_DENIED',
    targetPath: '/registrations/reg_04',
    payloadSummary: { authUid: 'alice', status: 'confirmed' },
    enforcedByRule: "incoming().status == 'pending'",
  },
  {
    id: 5,
    name: 'Shadow / Ghost Field Injection',
    expectedResult: 'PERMISSION_DENIED',
    targetPath: '/registrations/reg_05',
    payloadSummary: { authUid: 'alice', isVip: true },
    enforcedByRule: 'data.keys().hasOnly([...]) rejects unknown keys',
  },
  {
    id: 6,
    name: 'Client Timestamp Forgery',
    expectedResult: 'PERMISSION_DENIED',
    targetPath: '/registrations/reg_06',
    payloadSummary: { createdAt: '2020-01-01T00:00:00Z' },
    enforcedByRule: 'incoming().createdAt == request.time',
  },
  {
    id: 7,
    name: 'Terms & Privacy Consent Bypass',
    expectedResult: 'PERMISSION_DENIED',
    targetPath: '/registrations/reg_07',
    payloadSummary: { termsAccepted: false, privacyAccepted: true },
    enforcedByRule: 'data.termsAccepted == true && data.privacyAccepted == true',
  },
  {
    id: 8,
    name: 'Activity Allowlist Poisoning',
    expectedResult: 'PERMISSION_DENIED',
    targetPath: '/registrations/reg_08',
    payloadSummary: { selectedActivities: ['Unauthorized Sport'] },
    enforcedByRule: 'data.selectedActivities.hasOnly([...10 allowed activities...])',
  },
  {
    id: 9,
    name: 'ID Poisoning & String Exhaustion',
    expectedResult: 'PERMISSION_DENIED',
    targetPath: '/registrations/invalid$id',
    payloadSummary: { id: 'invalid$id', fullNameLength: 2048 },
    enforcedByRule: 'isValidId(registrationId) && data.fullName.size() <= 100',
  },
  {
    id: 10,
    name: 'Cross-User PII Blanket List',
    expectedResult: 'PERMISSION_DENIED',
    targetPath: '/registrations',
    payloadSummary: { authUid: 'alice', query: 'unscoped collection list' },
    enforcedByRule: 'allow list: if isSignedIn() && (resource.data.userId == request.auth.uid || isAdmin())',
  },
  {
    id: 11,
    name: 'Terminal State Mutation by Camper',
    expectedResult: 'PERMISSION_DENIED',
    targetPath: '/registrations/reg_confirmed',
    payloadSummary: { authUid: 'alice', existingStatus: 'confirmed', incomingStatus: 'pending' },
    enforcedByRule: "existing().status == 'pending' && incoming().status == 'cancelled'",
  },
  {
    id: 12,
    name: 'Admin Email Spoofing & Self-Promotion',
    expectedResult: 'PERMISSION_DENIED',
    targetPath: '/admins/alice',
    payloadSummary: { email: 'jayasria44@gmail.com', email_verified: false },
    enforcedByRule: 'isAdmin() requires email_verified == true; /admins denies all client writes',
  },
];
