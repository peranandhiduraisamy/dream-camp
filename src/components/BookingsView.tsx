import { useEffect, useState } from 'react';
import {
  collection,
  doc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  updateDoc,
  where,
  type Timestamp,
} from 'firebase/firestore';
import {
  Calendar,
  CheckCircle2,
  Clock,
  LogIn,
  LogOut,
  Plus,
  Users,
  XCircle,
} from 'lucide-react';
import {
  db,
  signInWithGoogle,
  signOutUser,
  OperationType,
  handleFirestoreError,
  type User,
} from '../firebase';
import { ADMIN_EMAIL, type ActivityName } from '../data/campData';

interface BookingsViewProps {
  authReady: boolean;
  user: User | null;
  onNavigateRegister: () => void;
}

interface RegistrationRecord {
  id: string;
  userId: string;
  fullName: string;
  dateOfBirth: string;
  gender: string;
  mobileNumber: string;
  email: string;
  address: string;
  district: string;
  state: string;
  preferredCampDate: string;
  numberOfParticipants: number;
  selectedActivities: ActivityName[];
  emergencyContactName: string;
  emergencyContactNumber: string;
  medicalConditions?: string;
  foodPreference: string;
  additionalMessage?: string;
  status: 'pending' | 'confirmed' | 'cancelled';
  createdAt?: Timestamp;
}

function StatusLabel({ status }: { status: RegistrationRecord['status'] }) {
  if (status === 'confirmed') {
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1E4D2B]">
        <CheckCircle2 className="w-4 h-4 shrink-0" />
        Confirmed
      </span>
    );
  }
  if (status === 'cancelled') {
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#54341E]">
        <XCircle className="w-4 h-4 shrink-0" />
        Cancelled
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#6E472B]">
      <Clock className="w-4 h-4 shrink-0" />
      Pending Review
    </span>
  );
}

export function BookingsView({
  authReady,
  user,
  onNavigateRegister,
}: BookingsViewProps) {
  const isAdmin = Boolean(
    user && user.emailVerified && user.email === ADMIN_EMAIL
  );

  const [scope, setScope] = useState<'mine' | 'all'>('mine');
  const [registrations, setRegistrations] = useState<RegistrationRecord[]>([]);
  const [loading, setLoading] = useState(false);
  const [confirmCancelId, setConfirmCancelId] = useState<string | null>(null);
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [authError, setAuthError] = useState<string | null>(null);

  const loadRegistrations = async () => {
    if (!authReady || !user) return;
    setLoading(true);
    const path = 'registrations';
    try {
      const q =
        scope === 'all' && isAdmin
          ? query(collection(db, path), limit(50))
          : query(collection(db, path), where('userId', '==', user.uid), limit(50));

      const snapshot = await getDocs(q);
      const items: RegistrationRecord[] = snapshot.docs.map((d) => ({
        id: d.id,
        ...(d.data() as Omit<RegistrationRecord, 'id'>),
      }));

      items.sort((a, b) => {
        const ta = a.createdAt?.toMillis?.() ?? 0;
        const tb = b.createdAt?.toMillis?.() ?? 0;
        return tb - ta;
      });

      setRegistrations(items);
    } catch (error) {
      setLoading(false);
      handleFirestoreError(error, OperationType.LIST, path);
    }
    setLoading(false);
  };

  useEffect(() => {
    if (authReady && user) {
      loadRegistrations();
    } else {
      setRegistrations([]);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [authReady, user?.uid, scope]);

  const handleStatusChange = async (
    regId: string,
    nextStatus: 'confirmed' | 'cancelled'
  ) => {
    setUpdatingId(regId);
    const docPath = `registrations/${regId}`;
    try {
      await updateDoc(doc(db, 'registrations', regId), {
        status: nextStatus,
        updatedAt: serverTimestamp(),
      });
      setRegistrations((prev) =>
        prev.map((item) =>
          item.id === regId ? { ...item, status: nextStatus } : item
        )
      );
      setConfirmCancelId(null);
    } catch (error) {
      setUpdatingId(null);
      handleFirestoreError(error, OperationType.UPDATE, docPath);
    }
    setUpdatingId(null);
  };

  const handleSignIn = async () => {
    setAuthError(null);
    try {
      await signInWithGoogle();
    } catch (error) {
      const msg = error instanceof Error ? error.message : 'Unable to sign in.';
      if (!msg.includes('popup-closed-by-user')) {
        setAuthError(msg);
      }
    }
  };

  if (!authReady) {
    return (
      <section className="min-h-[70vh] bg-[#F7F4EC] py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto bg-white border border-[#D8DCD4] rounded-2xl p-10 text-center text-sm text-[#4A594F]">
          Connecting to camp booking records...
        </div>
      </section>
    );
  }

  if (!user) {
    return (
      <section className="min-h-[70vh] bg-[#F7F4EC] py-16 px-4 sm:px-6 lg:px-8 flex items-center">
        <div className="max-w-lg mx-auto w-full bg-white border border-[#D8DCD4] rounded-2xl p-8 sm:p-10 text-center space-y-5">
          <p className="text-xs font-semibold tracking-wider text-[#6E472B] uppercase">
            Camper Portal
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#0F2417]">
            Sign in to View Your Camp Bookings
          </h1>
          <p className="text-sm text-[#4A594F] leading-relaxed">
            Access your submitted Dream Adventure Camp registrations, check
            confirmation status, or manage upcoming Tamil Nadu camp dates.
          </p>
          {authError && (
            <p className="text-xs text-[#54341E] bg-[#FAF7F0] border border-[#6E472B] rounded-lg p-3">
              {authError}
            </p>
          )}
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
            <button
              type="button"
              onClick={handleSignIn}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#1E4D2B] text-white text-sm font-semibold hover:bg-[#163320] transition-colors cursor-pointer"
            >
              <LogIn className="w-4 h-4" />
              Sign in with Google
            </button>
            <button
              type="button"
              onClick={onNavigateRegister}
              className="w-full sm:w-auto px-6 py-3 rounded-lg border border-[#D8DCD4] bg-[#FAF7F0] text-[#0F2417] text-sm font-medium hover:bg-[#E5E7E2] transition-colors cursor-pointer"
            >
              New Registration
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="min-h-[75vh] bg-[#F7F4EC] py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[#D8DCD4]">
          <div className="space-y-1.5">
            <p className="text-xs font-semibold tracking-wider text-[#6E472B] uppercase">
              Camper Bookings · {user.email}
            </p>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#0F2417]">
              My Camp Registrations
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onNavigateRegister}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#1E4D2B] text-white text-xs font-semibold hover:bg-[#163320] transition-colors cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              New Registration
            </button>
            <button
              type="button"
              onClick={() => signOutUser()}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg border border-[#D8DCD4] bg-white text-[#0F2417] text-xs font-medium hover:bg-[#E5E7E2] transition-colors cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              Sign Out
            </button>
          </div>
        </div>

        {isAdmin && (
          <div className="flex items-center gap-1.5 p-1.5 bg-[#E5E7E2] rounded-xl w-fit">
            <button
              type="button"
              onClick={() => setScope('mine')}
              className={`px-4 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                scope === 'mine'
                  ? 'bg-[#1E4D2B] text-white'
                  : 'text-[#37473C] hover:text-[#0F2417]'
              }`}
            >
              My Registrations
            </button>
            <button
              type="button"
              onClick={() => setScope('all')}
              className={`px-4 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                scope === 'all'
                  ? 'bg-[#1E4D2B] text-white'
                  : 'text-[#37473C] hover:text-[#0F2417]'
              }`}
            >
              Coordinator Desk (All Campers)
            </button>
          </div>
        )}

        {loading ? (
          <div className="bg-white border border-[#D8DCD4] rounded-2xl p-10 text-center text-sm text-[#4A594F]">
            Loading registrations...
          </div>
        ) : registrations.length === 0 ? (
          <div className="bg-white border border-[#D8DCD4] rounded-2xl p-10 text-center space-y-4">
            <h2 className="font-display text-xl font-bold text-[#0F2417]">
              No Registrations Found
            </h2>
            <p className="text-sm text-[#4A594F] max-w-md mx-auto">
              You have not submitted a Dream Adventure Camp registration under
              this account yet.
            </p>
            <button
              type="button"
              onClick={onNavigateRegister}
              className="px-5 py-2.5 rounded-lg bg-[#1E4D2B] text-white text-sm font-semibold hover:bg-[#163320] transition-colors cursor-pointer"
            >
              Complete Registration Form
            </button>
          </div>
        ) : (
          <div className="space-y-5">
            {registrations.map((reg) => (
              <article
                key={reg.id}
                className="bg-white border border-[#D8DCD4] rounded-2xl p-6 sm:p-8 space-y-5"
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-4 border-b border-[#E5E7E2]">
                  <div className="space-y-1">
                    <p className="text-xs font-mono text-[#4A594F] tabular-nums">
                      Ref: {reg.id}
                    </p>
                    <h2 className="font-display text-xl font-bold text-[#0F2417]">
                      {reg.fullName}
                    </h2>
                    <p className="text-xs text-[#4A594F]">
                      {reg.district}, {reg.state} · {reg.mobileNumber} ·{' '}
                      {reg.email}
                    </p>
                  </div>
                  <StatusLabel status={reg.status} />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
                  <div className="flex items-center gap-2 text-[#37473C]">
                    <Calendar className="w-4 h-4 text-[#1E4D2B] shrink-0" />
                    <span>
                      Camp Date:{' '}
                      <strong className="text-[#0F2417] tabular-nums">
                        {reg.preferredCampDate}
                      </strong>
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-[#37473C]">
                    <Users className="w-4 h-4 text-[#1E4D2B] shrink-0" />
                    <span>
                      Participants:{' '}
                      <strong className="text-[#0F2417] tabular-nums">
                        {reg.numberOfParticipants}
                      </strong>
                    </span>
                  </div>
                  <div className="text-[#37473C]">
                    Meal:{' '}
                    <strong className="text-[#0F2417]">
                      {reg.foodPreference}
                    </strong>
                  </div>
                </div>

                <div className="space-y-1 text-sm">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#6E472B]">
                    Selected Activities
                  </p>
                  <p className="text-[#0F2417] font-medium">
                    {reg.selectedActivities.join(' · ')}
                  </p>
                </div>

                {(reg.medicalConditions || reg.additionalMessage) && (
                  <div className="bg-[#FAF7F0] rounded-xl p-4 text-xs text-[#37473C] space-y-1.5">
                    {reg.medicalConditions && (
                      <p>
                        <strong>Medical Notes:</strong> {reg.medicalConditions}
                      </p>
                    )}
                    {reg.additionalMessage && (
                      <p>
                        <strong>Message:</strong> {reg.additionalMessage}
                      </p>
                    )}
                  </div>
                )}

                <div className="pt-2 flex flex-wrap items-center justify-between gap-3 text-xs text-[#4A594F]">
                  <span>
                    Emergency Contact: {reg.emergencyContactName} (
                    {reg.emergencyContactNumber})
                  </span>

                  <div className="flex flex-wrap items-center gap-2">
                    {isAdmin && reg.status === 'pending' && (
                      <button
                        type="button"
                        disabled={updatingId === reg.id}
                        onClick={() => handleStatusChange(reg.id, 'confirmed')}
                        className="px-3.5 py-2 rounded-lg bg-[#1E4D2B] text-white font-semibold hover:bg-[#163320] transition-colors cursor-pointer disabled:opacity-60"
                      >
                        Confirm Booking
                      </button>
                    )}

                    {reg.status === 'pending' &&
                      (confirmCancelId === reg.id ? (
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            disabled={updatingId === reg.id}
                            onClick={() =>
                              handleStatusChange(reg.id, 'cancelled')
                            }
                            className="px-3.5 py-2 rounded-lg bg-[#6E472B] text-white font-semibold hover:bg-[#54341E] transition-colors cursor-pointer"
                          >
                            Confirm Cancel
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmCancelId(null)}
                            className="px-3 py-2 rounded-lg border border-[#D8DCD4] bg-white text-[#0F2417] font-medium cursor-pointer"
                          >
                            Keep
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setConfirmCancelId(reg.id)}
                          className="px-3.5 py-2 rounded-lg border border-[#D8DCD4] bg-white text-[#54341E] font-semibold hover:bg-[#FAF7F0] transition-colors cursor-pointer"
                        >
                          Cancel Registration
                        </button>
                      ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
