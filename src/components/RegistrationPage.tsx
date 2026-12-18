import { useEffect, useState, type FormEvent } from 'react';
import {
  collection,
  addDoc,
  serverTimestamp,
} from 'firebase/firestore';
import {
  ArrowLeft,
  Check,
  CheckCircle2,
  AlertTriangle,
  LogIn,
  ShieldCheck,
  X,
} from 'lucide-react';
import {
  db,
  signInWithGoogle,
  OperationType,
  handleFirestoreError,
  type User,
} from '../firebase';
import {
  ALLOWED_ACTIVITIES,
  FOOD_PREFERENCES,
  GENDER_OPTIONS,
  TAMIL_NADU_DISTRICTS,
  VALIDATION_RULES,
  type ActivityName,
} from '../data/campData';

interface RegistrationPageProps {
  user: User | null;
  preselectedActivity?: ActivityName | null;
  onBackHome: () => void;
  onNavigateBookings: () => void;
}

interface FormState {
  fullName: string;
  dateOfBirth: string;
  gender: string;
  mobileNumber: string;
  email: string;
  address: string;
  district: string;
  customDistrict: string;
  state: string;
  preferredCampDate: string;
  numberOfParticipants: string;
  selectedActivities: ActivityName[];
  emergencyContactName: string;
  emergencyContactNumber: string;
  medicalConditions: string;
  foodPreference: string;
  additionalMessage: string;
  termsAccepted: boolean;
  privacyAccepted: boolean;
}

interface SubmittedReceipt {
  id: string;
  fullName: string;
  preferredCampDate: string;
  numberOfParticipants: number;
  selectedActivities: ActivityName[];
  foodPreference: string;
  email: string;
}

type FieldErrors = Partial<Record<keyof FormState | 'form', string>>;

function getTodayDateString(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function RegistrationPage({
  user,
  preselectedActivity,
  onBackHome,
  onNavigateBookings,
}: RegistrationPageProps) {
  const [form, setForm] = useState<FormState>({
    fullName: user?.displayName || '',
    dateOfBirth: '',
    gender: '',
    mobileNumber: '',
    email: user?.email || '',
    address: '',
    district: '',
    customDistrict: '',
    state: 'Tamil Nadu',
    preferredCampDate: '',
    numberOfParticipants: '1',
    selectedActivities: preselectedActivity ? [preselectedActivity] : ['Trekking', 'Camping'],
    emergencyContactName: '',
    emergencyContactNumber: '',
    medicalConditions: '',
    foodPreference: 'Vegetarian',
    additionalMessage: '',
    termsAccepted: false,
    privacyAccepted: false,
  });

  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [authLoading, setAuthLoading] = useState(false);
  const [receipt, setReceipt] = useState<SubmittedReceipt | null>(null);
  const [showTermsModal, setShowTermsModal] = useState(false);

  useEffect(() => {
    if (user) {
      setForm((prev) => ({
        ...prev,
        fullName: prev.fullName || user.displayName || '',
        email: prev.email || user.email || '',
      }));
    }
  }, [user]);

  useEffect(() => {
    if (preselectedActivity) {
      setForm((prev) => ({
        ...prev,
        selectedActivities: prev.selectedActivities.includes(preselectedActivity)
          ? prev.selectedActivities
          : [...prev.selectedActivities, preselectedActivity],
      }));
    }
  }, [preselectedActivity]);

  const toggleActivity = (activity: ActivityName) => {
    setForm((prev) => {
      const exists = prev.selectedActivities.includes(activity);
      const next = exists
        ? prev.selectedActivities.filter((a) => a !== activity)
        : [...prev.selectedActivities, activity];
      return { ...prev, selectedActivities: next };
    });
    setErrors((prev) => ({ ...prev, selectedActivities: undefined }));
  };

  const resolvedDistrict =
    form.district === 'Other' ? form.customDistrict.trim() : form.district.trim();

  const validateForm = (): FieldErrors => {
    const nextErrors: FieldErrors = {};
    const name = form.fullName.trim();
    if (
      name.length < VALIDATION_RULES.fullName.min ||
      name.length > VALIDATION_RULES.fullName.max
    ) {
      nextErrors.fullName = `Full name must be ${VALIDATION_RULES.fullName.min} to ${VALIDATION_RULES.fullName.max} characters.`;
    }

    if (!VALIDATION_RULES.datePattern.test(form.dateOfBirth)) {
      nextErrors.dateOfBirth = 'Please enter a valid date of birth.';
    } else if (form.dateOfBirth >= getTodayDateString()) {
      nextErrors.dateOfBirth = 'Date of birth must be in the past.';
    }

    if (!GENDER_OPTIONS.includes(form.gender as (typeof GENDER_OPTIONS)[number])) {
      nextErrors.gender = 'Please select your gender.';
    }

    const mobile = form.mobileNumber.trim();
    if (!VALIDATION_RULES.phonePattern.test(mobile)) {
      nextErrors.mobileNumber =
        'Enter a valid 10–15 digit mobile number (digits, +, -, spaces).';
    }

    const email = form.email.trim();
    if (
      !VALIDATION_RULES.emailPattern.test(email) ||
      email.length > VALIDATION_RULES.emailMax
    ) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    const addr = form.address.trim();
    if (
      addr.length < VALIDATION_RULES.address.min ||
      addr.length > VALIDATION_RULES.address.max
    ) {
      nextErrors.address = `Address must be ${VALIDATION_RULES.address.min} to ${VALIDATION_RULES.address.max} characters.`;
    }

    if (
      resolvedDistrict.length < VALIDATION_RULES.district.min ||
      resolvedDistrict.length > VALIDATION_RULES.district.max
    ) {
      nextErrors.district = 'Please select or enter your district.';
    }

    const state = form.state.trim();
    if (
      state.length < VALIDATION_RULES.state.min ||
      state.length > VALIDATION_RULES.state.max
    ) {
      nextErrors.state = 'Please enter a valid state name.';
    }

    if (!VALIDATION_RULES.datePattern.test(form.preferredCampDate)) {
      nextErrors.preferredCampDate = 'Please select your preferred camp arrival date.';
    } else if (form.preferredCampDate < getTodayDateString()) {
      nextErrors.preferredCampDate = 'Preferred camp date cannot be in the past.';
    }

    const participants = Number(form.numberOfParticipants);
    if (
      !Number.isInteger(participants) ||
      participants < VALIDATION_RULES.participants.min ||
      participants > VALIDATION_RULES.participants.max
    ) {
      nextErrors.numberOfParticipants = `Participants must be a whole number between ${VALIDATION_RULES.participants.min} and ${VALIDATION_RULES.participants.max}.`;
    }

    if (form.selectedActivities.length === 0) {
      nextErrors.selectedActivities = 'Select at least one adventure activity.';
    }

    const emergName = form.emergencyContactName.trim();
    if (
      emergName.length < VALIDATION_RULES.emergencyName.min ||
      emergName.length > VALIDATION_RULES.emergencyName.max
    ) {
      nextErrors.emergencyContactName =
        'Please enter an emergency contact full name.';
    }

    const emergPhone = form.emergencyContactNumber.trim();
    if (!VALIDATION_RULES.phonePattern.test(emergPhone)) {
      nextErrors.emergencyContactNumber =
        'Enter a valid 10–15 digit emergency contact number.';
    }

    if (form.medicalConditions.trim().length > VALIDATION_RULES.medicalMax) {
      nextErrors.medicalConditions = `Medical conditions must be under ${VALIDATION_RULES.medicalMax} characters.`;
    }

    if (
      !FOOD_PREFERENCES.includes(
        form.foodPreference as (typeof FOOD_PREFERENCES)[number]
      )
    ) {
      nextErrors.foodPreference = 'Please select a food preference.';
    }

    if (form.additionalMessage.trim().length > VALIDATION_RULES.messageMax) {
      nextErrors.additionalMessage = `Additional message must be under ${VALIDATION_RULES.messageMax} characters.`;
    }

    if (!form.termsAccepted) {
      nextErrors.termsAccepted =
        'You must accept the camp terms and conditions to register.';
    }

    if (!form.privacyAccepted) {
      nextErrors.privacyAccepted =
        'Privacy consent is required to process your registration.';
    }

    return nextErrors;
  };

  const handleGoogleSignIn = async () => {
    setAuthLoading(true);
    setErrors((prev) => ({ ...prev, form: undefined }));
    try {
      await signInWithGoogle();
    } catch (error) {
      const msg =
        error instanceof Error ? error.message : 'Unable to sign in with Google.';
      if (!msg.includes('popup-closed-by-user')) {
        setErrors((prev) => ({
          ...prev,
          form: `Sign-in could not complete: ${msg}`,
        }));
      }
    } finally {
      setAuthLoading(false);
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      const firstErrorEl = document.querySelector('[data-field-error="true"]');
      firstErrorEl?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }

    setErrors({});
    setSubmitting(true);

    let activeUser = user;
    if (!activeUser) {
      try {
        activeUser = await signInWithGoogle();
      } catch (error) {
        const msg =
          error instanceof Error ? error.message : 'Sign-in was cancelled.';
        setErrors({
          form: msg.includes('popup-closed-by-user')
            ? 'Please complete Google sign-in to submit and save your registration.'
            : `Google sign-in failed: ${msg}`,
        });
        setSubmitting(false);
        return;
      }
    }

    if (!activeUser.emailVerified) {
      setErrors({
        form: 'A verified email account is required to submit a camp registration.',
      });
      setSubmitting(false);
      return;
    }

    const participantsCount = parseInt(form.numberOfParticipants, 10);
    const medicalTrimmed = form.medicalConditions.trim();
    const messageTrimmed = form.additionalMessage.trim();

    const payload: Record<string, unknown> = {
      userId: activeUser.uid,
      fullName: form.fullName.trim().slice(0, VALIDATION_RULES.fullName.max),
      dateOfBirth: form.dateOfBirth,
      gender: form.gender,
      mobileNumber: form.mobileNumber.trim().slice(0, 15),
      email: form.email.trim().slice(0, VALIDATION_RULES.emailMax),
      address: form.address.trim().slice(0, VALIDATION_RULES.address.max),
      district: resolvedDistrict.slice(0, VALIDATION_RULES.district.max),
      state: form.state.trim().slice(0, VALIDATION_RULES.state.max),
      preferredCampDate: form.preferredCampDate,
      numberOfParticipants: participantsCount,
      selectedActivities: [...form.selectedActivities],
      emergencyContactName: form.emergencyContactName
        .trim()
        .slice(0, VALIDATION_RULES.emergencyName.max),
      emergencyContactNumber: form.emergencyContactNumber.trim().slice(0, 15),
      foodPreference: form.foodPreference,
      termsAccepted: true,
      privacyAccepted: true,
      status: 'pending',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    };

    if (medicalTrimmed.length > 0) {
      payload.medicalConditions = medicalTrimmed.slice(
        0,
        VALIDATION_RULES.medicalMax
      );
    }
    if (messageTrimmed.length > 0) {
      payload.additionalMessage = messageTrimmed.slice(
        0,
        VALIDATION_RULES.messageMax
      );
    }

    try {
      const docRef = await addDoc(collection(db, 'registrations'), payload);
      setReceipt({
        id: docRef.id,
        fullName: payload.fullName as string,
        preferredCampDate: payload.preferredCampDate as string,
        numberOfParticipants: participantsCount,
        selectedActivities: [...form.selectedActivities],
        foodPreference: payload.foodPreference as string,
        email: payload.email as string,
      });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (error) {
      setSubmitting(false);
      handleFirestoreError(error, OperationType.CREATE, 'registrations');
    }
    setSubmitting(false);
  };

  if (receipt) {
    return (
      <section className="min-h-[75vh] bg-[#F7F4EC] py-14 px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto bg-white border border-[#D8DCD4] rounded-2xl p-8 sm:p-10 space-y-6">
          <div className="flex items-center gap-3 text-[#1E4D2B]">
            <CheckCircle2 className="w-8 h-8 shrink-0" />
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#6E472B]">
                Registration Submitted
              </p>
              <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#0F2417]">
                Your Camp Spot Is Reserved for Review
              </h1>
            </div>
          </div>

          <p className="text-sm sm:text-base text-[#37473C] leading-relaxed">
            Thank you, <strong className="text-[#0F2417]">{receipt.fullName}</strong>.
            Your registration has been securely saved to Dream Adventure Camp. Our
            Tamil Nadu basecamp coordinator will review your preferred date and
            activity schedule shortly.
          </p>

          <div className="bg-[#FAF7F0] border border-[#D8DCD4] rounded-xl p-5 space-y-3 text-sm">
            <div className="flex justify-between gap-4 border-b border-[#E5E7E2] pb-2.5">
              <span className="text-[#4A594F]">Registration Reference</span>
              <span className="font-mono font-semibold text-[#0F2417] tabular-nums">
                {receipt.id}
              </span>
            </div>
            <div className="flex justify-between gap-4 border-b border-[#E5E7E2] pb-2.5">
              <span className="text-[#4A594F]">Preferred Camp Date</span>
              <span className="font-semibold text-[#0F2417] tabular-nums">
                {receipt.preferredCampDate}
              </span>
            </div>
            <div className="flex justify-between gap-4 border-b border-[#E5E7E2] pb-2.5">
              <span className="text-[#4A594F]">Participants</span>
              <span className="font-semibold text-[#0F2417] tabular-nums">
                {receipt.numberOfParticipants}
              </span>
            </div>
            <div className="flex justify-between gap-4 border-b border-[#E5E7E2] pb-2.5">
              <span className="text-[#4A594F]">Food Preference</span>
              <span className="font-semibold text-[#0F2417]">
                {receipt.foodPreference}
              </span>
            </div>
            <div className="space-y-1">
              <span className="text-[#4A594F] block">Selected Activities</span>
              <p className="font-medium text-[#1E4D2B]">
                {receipt.selectedActivities.join(' · ')}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="button"
              onClick={onNavigateBookings}
              className="px-5 py-3 rounded-lg bg-[#1E4D2B] text-white text-sm font-semibold hover:bg-[#163320] transition-colors cursor-pointer"
            >
              View My Bookings
            </button>
            <button
              type="button"
              onClick={() => {
                setReceipt(null);
                setForm((prev) => ({
                  ...prev,
                  preferredCampDate: '',
                  additionalMessage: '',
                  termsAccepted: false,
                  privacyAccepted: false,
                }));
              }}
              className="px-5 py-3 rounded-lg border border-[#D8DCD4] bg-white text-[#0F2417] text-sm font-medium hover:bg-[#E5E7E2] transition-colors cursor-pointer"
            >
              Submit Another Registration
            </button>
            <button
              type="button"
              onClick={onBackHome}
              className="px-4 py-3 text-sm font-medium text-[#6E472B] hover:underline cursor-pointer"
            >
              Return Home
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-[#F7F4EC] py-10 sm:py-14 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-8">
        <div>
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1E4D2B] hover:underline cursor-pointer mb-4"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Camp Overview
          </button>

          <div className="space-y-2">
            <p className="text-xs font-semibold tracking-wider text-[#6E472B] uppercase">
              Tamil Nadu Wilderness Basecamp
            </p>
            <h1
              className="font-display text-2xl sm:text-4xl font-bold text-[#0F2417] tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              DREAM ADVENTURE CAMP – REGISTRATION FORM
            </h1>
            <p className="text-sm sm:text-base text-[#4A594F]">
              Complete all required camper, emergency, and activity details below
              to book your adventure stay.
            </p>
          </div>
        </div>

        {/* Account Status Banner */}
        <div className="bg-white border border-[#D8DCD4] rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          {user ? (
            <div className="flex items-center gap-3">
              <ShieldCheck className="w-5 h-5 text-[#1E4D2B] shrink-0" />
              <div className="text-sm">
                <p className="font-semibold text-[#0F2417]">
                  Signed in as {user.displayName || user.email}
                </p>
                <p className="text-xs text-[#4A594F]">
                  Your registration will be linked securely to {user.email}
                </p>
              </div>
            </div>
          ) : (
            <>
              <div className="text-sm space-y-0.5">
                <p className="font-semibold text-[#0F2417]">
                  Google Account Verification
                </p>
                <p className="text-xs text-[#4A594F]">
                  Sign in now or directly when submitting the form to securely
                  save and track your booking.
                </p>
              </div>
              <button
                type="button"
                disabled={authLoading}
                onClick={handleGoogleSignIn}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-[#1E4D2B] text-[#1E4D2B] text-xs font-semibold hover:bg-[#1E4D2B] hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60"
              >
                <LogIn className="w-4 h-4" />
                {authLoading ? 'Signing in...' : 'Sign in with Google'}
              </button>
            </>
          )}
        </div>

        {errors.form && (
          <div
            role="alert"
            className="bg-[#FAF7F0] border border-[#6E472B] rounded-xl p-4 flex items-start gap-3 text-sm text-[#54341E]"
          >
            <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5" />
            <span>{errors.form}</span>
          </div>
        )}

        <form
          onSubmit={handleSubmit}
          noValidate
          className="bg-white border border-[#D8DCD4] rounded-2xl p-6 sm:p-10 space-y-10"
        >
          {/* Section 1: Camper Personal Details */}
          <div className="space-y-6">
            <div className="pb-3 border-b border-[#E5E7E2]">
              <h2 className="font-display text-xl font-bold text-[#0F2417]">
                01. Camper Personal Details
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="sm:col-span-2" data-field-error={Boolean(errors.fullName)}>
                <label
                  htmlFor="fullName"
                  className="block text-sm font-medium text-[#0F2417] mb-1.5"
                >
                  Full Name <span className="text-[#6E472B]">*</span>
                </label>
                <input
                  id="fullName"
                  type="text"
                  maxLength={VALIDATION_RULES.fullName.max}
                  value={form.fullName}
                  onChange={(e) => {
                    setForm({ ...form, fullName: e.target.value });
                    setErrors({ ...errors, fullName: undefined });
                  }}
                  placeholder="Enter your full name"
                  className="w-full px-4 py-2.5 rounded-lg border border-[#D8DCD4] bg-[#FAF7F0] text-[#0F2417] text-sm focus:outline-none focus:border-[#1E4D2B] focus:bg-white"
                />
                {errors.fullName && (
                  <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#54341E]">
                    <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                    {errors.fullName}
                  </p>
                )}
              </div>

              <div data-field-error={Boolean(errors.dateOfBirth)}>
                <label
                  htmlFor="dateOfBirth"
                  className="block text-sm font-medium text-[#0F2417] mb-1.5"
                >
                  Date of Birth <span className="text-[#6E472B]">*</span>
                </label>
                <input
                  id="dateOfBirth"
                  type="date"
                  max={getTodayDateString()}
                  value={form.dateOfBirth}
                  onChange={(e) => {
                    setForm({ ...form, dateOfBirth: e.target.value });
                    setErrors({ ...errors, dateOfBirth: undefined });
                  }}
                  className="w-full px-4 py-2.5 rounded-lg border border-[#D8DCD4] bg-[#FAF7F0] text-[#0F2417] text-sm focus:outline-none focus:border-[#1E4D2B] focus:bg-white"
                />
                {errors.dateOfBirth && (
                  <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#54341E]">
                    <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                    {errors.dateOfBirth}
                  </p>
                )}
              </div>

              <div data-field-error={Boolean(errors.gender)}>
                <label
                  htmlFor="gender"
                  className="block text-sm font-medium text-[#0F2417] mb-1.5"
                >
                  Gender <span className="text-[#6E472B]">*</span>
                </label>
                <select
                  id="gender"
                  value={form.gender}
                  onChange={(e) => {
                    setForm({ ...form, gender: e.target.value });
                    setErrors({ ...errors, gender: undefined });
                  }}
                  className="w-full px-4 py-2.5 rounded-lg border border-[#D8DCD4] bg-[#FAF7F0] text-[#0F2417] text-sm focus:outline-none focus:border-[#1E4D2B] focus:bg-white"
                >
                  <option value="">Select gender</option>
                  {GENDER_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
                {errors.gender && (
                  <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#54341E]">
                    <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                    {errors.gender}
                  </p>
                )}
              </div>

              <div data-field-error={Boolean(errors.mobileNumber)}>
                <label
                  htmlFor="mobileNumber"
                  className="block text-sm font-medium text-[#0F2417] mb-1.5"
                >
                  Mobile Number <span className="text-[#6E472B]">*</span>
                </label>
                <input
                  id="mobileNumber"
                  type="tel"
                  maxLength={15}
                  value={form.mobileNumber}
                  onChange={(e) => {
                    setForm({ ...form, mobileNumber: e.target.value });
                    setErrors({ ...errors, mobileNumber: undefined });
                  }}
                  placeholder="+91 98765 43210"
                  className="w-full px-4 py-2.5 rounded-lg border border-[#D8DCD4] bg-[#FAF7F0] text-[#0F2417] text-sm focus:outline-none focus:border-[#1E4D2B] focus:bg-white"
                />
                {errors.mobileNumber && (
                  <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#54341E]">
                    <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                    {errors.mobileNumber}
                  </p>
                )}
              </div>

              <div data-field-error={Boolean(errors.email)}>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-[#0F2417] mb-1.5"
                >
                  Email Address <span className="text-[#6E472B]">*</span>
                </label>
                <input
                  id="email"
                  type="email"
                  maxLength={VALIDATION_RULES.emailMax}
                  value={form.email}
                  onChange={(e) => {
                    setForm({ ...form, email: e.target.value });
                    setErrors({ ...errors, email: undefined });
                  }}
                  placeholder="camper@example.com"
                  className="w-full px-4 py-2.5 rounded-lg border border-[#D8DCD4] bg-[#FAF7F0] text-[#0F2417] text-sm focus:outline-none focus:border-[#1E4D2B] focus:bg-white"
                />
                {errors.email && (
                  <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#54341E]">
                    <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                    {errors.email}
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Section 2: Address */}
          <div className="space-y-6">
            <div className="pb-3 border-b border-[#E5E7E2]">
              <h2 className="font-display text-xl font-bold text-[#0F2417]">
                02. Residential Address
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="sm:col-span-2" data-field-error={Boolean(errors.address)}>
                <label
                  htmlFor="address"
                  className="block text-sm font-medium text-[#0F2417] mb-1.5"
                >
                  Address <span className="text-[#6E472B]">*</span>
                </label>
                <textarea
                  id="address"
                  rows={2}
                  maxLength={VALIDATION_RULES.address.max}
                  value={form.address}
                  onChange={(e) => {
                    setForm({ ...form, address: e.target.value });
                    setErrors({ ...errors, address: undefined });
                  }}
                  placeholder="Door number, street name, locality"
                  className="w-full px-4 py-2.5 rounded-lg border border-[#D8DCD4] bg-[#FAF7F0] text-[#0F2417] text-sm focus:outline-none focus:border-[#1E4D2B] focus:bg-white"
                />
                {errors.address && (
                  <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#54341E]">
                    <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                    {errors.address}
                  </p>
                )}
              </div>

              <div data-field-error={Boolean(errors.district)}>
                <label
                  htmlFor="district"
                  className="block text-sm font-medium text-[#0F2417] mb-1.5"
                >
                  District <span className="text-[#6E472B]">*</span>
                </label>
                <select
                  id="district"
                  value={form.district}
                  onChange={(e) => {
                    setForm({ ...form, district: e.target.value });
                    setErrors({ ...errors, district: undefined });
                  }}
                  className="w-full px-4 py-2.5 rounded-lg border border-[#D8DCD4] bg-[#FAF7F0] text-[#0F2417] text-sm focus:outline-none focus:border-[#1E4D2B] focus:bg-white"
                >
                  <option value="">Select district</option>
                  {TAMIL_NADU_DISTRICTS.map((dist) => (
                    <option key={dist} value={dist}>
                      {dist}
                    </option>
                  ))}
                  <option value="Other">Other District (Outside Tamil Nadu)</option>
                </select>
                {form.district === 'Other' && (
                  <input
                    type="text"
                    maxLength={VALIDATION_RULES.district.max}
                    value={form.customDistrict}
                    onChange={(e) => {
                      setForm({ ...form, customDistrict: e.target.value });
                      setErrors({ ...errors, district: undefined });
                    }}
                    placeholder="Enter your district name"
                    className="mt-2.5 w-full px-4 py-2.5 rounded-lg border border-[#D8DCD4] bg-[#FAF7F0] text-[#0F2417] text-sm focus:outline-none focus:border-[#1E4D2B] focus:bg-white"
                  />
                )}
                {errors.district && (
                  <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#54341E]">
                    <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                    {errors.district}
                  </p>
                )}
              </div>

              <div data-field-error={Boolean(errors.state)}>
                <label
                  htmlFor="state"
                  className="block text-sm font-medium text-[#0F2417] mb-1.5"
                >
                  State <span className="text-[#6E472B]">*</span>
                </label>
                <input
                  id="state"
                  type="text"
                  maxLength={VALIDATION_RULES.state.max}
                  value={form.state}
                  onChange={(e) => {
                    setForm({ ...form, state: e.target.value });
                    setErrors({ ...errors, state: undefined });
                  }}
                  placeholder="Tamil Nadu"
                  className="w-full px-4 py-2.5 rounded-lg border border-[#D8DCD4] bg-[#FAF7F0] text-[#0F2417] text-sm focus:outline-none focus:border-[#1E4D2B] focus:bg-white"
                />
                {errors.state && (
                  <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#54341E]">
                    <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                    {errors.state}
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Section 3: Camp Dates & Activities */}
          <div className="space-y-6">
            <div className="pb-3 border-b border-[#E5E7E2]">
              <h2 className="font-display text-xl font-bold text-[#0F2417]">
                03. Camp Schedule &amp; Adventure Activities
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div data-field-error={Boolean(errors.preferredCampDate)}>
                <label
                  htmlFor="preferredCampDate"
                  className="block text-sm font-medium text-[#0F2417] mb-1.5"
                >
                  Preferred Camp Date <span className="text-[#6E472B]">*</span>
                </label>
                <input
                  id="preferredCampDate"
                  type="date"
                  min={getTodayDateString()}
                  value={form.preferredCampDate}
                  onChange={(e) => {
                    setForm({ ...form, preferredCampDate: e.target.value });
                    setErrors({ ...errors, preferredCampDate: undefined });
                  }}
                  className="w-full px-4 py-2.5 rounded-lg border border-[#D8DCD4] bg-[#FAF7F0] text-[#0F2417] text-sm focus:outline-none focus:border-[#1E4D2B] focus:bg-white"
                />
                {errors.preferredCampDate && (
                  <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#54341E]">
                    <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                    {errors.preferredCampDate}
                  </p>
                )}
              </div>

              <div data-field-error={Boolean(errors.numberOfParticipants)}>
                <label
                  htmlFor="numberOfParticipants"
                  className="block text-sm font-medium text-[#0F2417] mb-1.5"
                >
                  Number of Participants <span className="text-[#6E472B]">*</span>
                </label>
                <input
                  id="numberOfParticipants"
                  type="number"
                  min={VALIDATION_RULES.participants.min}
                  max={VALIDATION_RULES.participants.max}
                  value={form.numberOfParticipants}
                  onChange={(e) => {
                    setForm({ ...form, numberOfParticipants: e.target.value });
                    setErrors({ ...errors, numberOfParticipants: undefined });
                  }}
                  className="w-full px-4 py-2.5 rounded-lg border border-[#D8DCD4] bg-[#FAF7F0] text-[#0F2417] text-sm tabular-nums focus:outline-none focus:border-[#1E4D2B] focus:bg-white"
                />
                {errors.numberOfParticipants && (
                  <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#54341E]">
                    <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                    {errors.numberOfParticipants}
                  </p>
                )}
              </div>
            </div>

            <div data-field-error={Boolean(errors.selectedActivities)}>
              <div className="flex items-center justify-between gap-4 mb-2.5">
                <span className="block text-sm font-medium text-[#0F2417]">
                  Select Adventure Activities <span className="text-[#6E472B]">*</span>
                </span>
                <span className="text-xs font-medium text-[#4A594F] tabular-nums">
                  {form.selectedActivities.length} / {ALLOWED_ACTIVITIES.length} selected
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {ALLOWED_ACTIVITIES.map((activity) => {
                  const checked = form.selectedActivities.includes(activity);
                  return (
                    <button
                      key={activity}
                      type="button"
                      role="checkbox"
                      aria-checked={checked}
                      onClick={() => toggleActivity(activity)}
                      className={`flex items-center justify-between gap-3 px-4 py-3 rounded-xl border text-left text-sm font-medium transition-colors cursor-pointer ${
                        checked
                          ? 'bg-[#1E4D2B] border-[#1E4D2B] text-white'
                          : 'bg-[#FAF7F0] border-[#D8DCD4] text-[#0F2417] hover:border-[#6E472B]'
                      }`}
                    >
                      <span>{activity}</span>
                      <span
                        className={`w-5 h-5 rounded flex items-center justify-center border shrink-0 ${
                          checked
                            ? 'bg-white border-white text-[#1E4D2B]'
                            : 'border-[#9BA59D] bg-white'
                        }`}
                      >
                        {checked && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                      </span>
                    </button>
                  );
                })}
              </div>

              {errors.selectedActivities && (
                <p className="mt-2 flex items-center gap-1.5 text-xs text-[#54341E]">
                  <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                  {errors.selectedActivities}
                </p>
              )}
            </div>
          </div>

          {/* Section 4: Emergency, Medical, Nutrition & Notes */}
          <div className="space-y-6">
            <div className="pb-3 border-b border-[#E5E7E2]">
              <h2 className="font-display text-xl font-bold text-[#0F2417]">
                04. Safety, Medical &amp; Camp Preferences
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div data-field-error={Boolean(errors.emergencyContactName)}>
                <label
                  htmlFor="emergencyContactName"
                  className="block text-sm font-medium text-[#0F2417] mb-1.5"
                >
                  Emergency Contact Name <span className="text-[#6E472B]">*</span>
                </label>
                <input
                  id="emergencyContactName"
                  type="text"
                  maxLength={VALIDATION_RULES.emergencyName.max}
                  value={form.emergencyContactName}
                  onChange={(e) => {
                    setForm({ ...form, emergencyContactName: e.target.value });
                    setErrors({ ...errors, emergencyContactName: undefined });
                  }}
                  placeholder="Parent, spouse, or guardian name"
                  className="w-full px-4 py-2.5 rounded-lg border border-[#D8DCD4] bg-[#FAF7F0] text-[#0F2417] text-sm focus:outline-none focus:border-[#1E4D2B] focus:bg-white"
                />
                {errors.emergencyContactName && (
                  <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#54341E]">
                    <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                    {errors.emergencyContactName}
                  </p>
                )}
              </div>

              <div data-field-error={Boolean(errors.emergencyContactNumber)}>
                <label
                  htmlFor="emergencyContactNumber"
                  className="block text-sm font-medium text-[#0F2417] mb-1.5"
                >
                  Emergency Contact Number <span className="text-[#6E472B]">*</span>
                </label>
                <input
                  id="emergencyContactNumber"
                  type="tel"
                  maxLength={15}
                  value={form.emergencyContactNumber}
                  onChange={(e) => {
                    setForm({ ...form, emergencyContactNumber: e.target.value });
                    setErrors({ ...errors, emergencyContactNumber: undefined });
                  }}
                  placeholder="+91 98765 00000"
                  className="w-full px-4 py-2.5 rounded-lg border border-[#D8DCD4] bg-[#FAF7F0] text-[#0F2417] text-sm focus:outline-none focus:border-[#1E4D2B] focus:bg-white"
                />
                {errors.emergencyContactNumber && (
                  <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#54341E]">
                    <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                    {errors.emergencyContactNumber}
                  </p>
                )}
              </div>

              <div data-field-error={Boolean(errors.foodPreference)}>
                <label
                  htmlFor="foodPreference"
                  className="block text-sm font-medium text-[#0F2417] mb-1.5"
                >
                  Food Preference <span className="text-[#6E472B]">*</span>
                </label>
                <select
                  id="foodPreference"
                  value={form.foodPreference}
                  onChange={(e) => {
                    setForm({ ...form, foodPreference: e.target.value });
                    setErrors({ ...errors, foodPreference: undefined });
                  }}
                  className="w-full px-4 py-2.5 rounded-lg border border-[#D8DCD4] bg-[#FAF7F0] text-[#0F2417] text-sm focus:outline-none focus:border-[#1E4D2B] focus:bg-white"
                >
                  {FOOD_PREFERENCES.map((pref) => (
                    <option key={pref} value={pref}>
                      {pref}
                    </option>
                  ))}
                </select>
                {errors.foodPreference && (
                  <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#54341E]">
                    <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                    {errors.foodPreference}
                  </p>
                )}
              </div>

              <div data-field-error={Boolean(errors.medicalConditions)}>
                <label
                  htmlFor="medicalConditions"
                  className="block text-sm font-medium text-[#0F2417] mb-1.5"
                >
                  Medical Conditions <span className="text-xs text-[#4A594F]">(Optional)</span>
                </label>
                <input
                  id="medicalConditions"
                  type="text"
                  maxLength={VALIDATION_RULES.medicalMax}
                  value={form.medicalConditions}
                  onChange={(e) => {
                    setForm({ ...form, medicalConditions: e.target.value });
                    setErrors({ ...errors, medicalConditions: undefined });
                  }}
                  placeholder="Allergies, asthma, or medications (if any)"
                  className="w-full px-4 py-2.5 rounded-lg border border-[#D8DCD4] bg-[#FAF7F0] text-[#0F2417] text-sm focus:outline-none focus:border-[#1E4D2B] focus:bg-white"
                />
                {errors.medicalConditions && (
                  <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#54341E]">
                    <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                    {errors.medicalConditions}
                  </p>
                )}
              </div>

              <div
                className="sm:col-span-2"
                data-field-error={Boolean(errors.additionalMessage)}
              >
                <label
                  htmlFor="additionalMessage"
                  className="block text-sm font-medium text-[#0F2417] mb-1.5"
                >
                  Additional Message <span className="text-xs text-[#4A594F]">(Optional)</span>
                </label>
                <textarea
                  id="additionalMessage"
                  rows={3}
                  maxLength={VALIDATION_RULES.messageMax}
                  value={form.additionalMessage}
                  onChange={(e) => {
                    setForm({ ...form, additionalMessage: e.target.value });
                    setErrors({ ...errors, additionalMessage: undefined });
                  }}
                  placeholder="Any group requirements, arrival timing notes, or special requests"
                  className="w-full px-4 py-2.5 rounded-lg border border-[#D8DCD4] bg-[#FAF7F0] text-[#0F2417] text-sm focus:outline-none focus:border-[#1E4D2B] focus:bg-white"
                />
                {errors.additionalMessage && (
                  <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#54341E]">
                    <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                    {errors.additionalMessage}
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Section 5: Terms & Privacy Consent */}
          <div className="space-y-4 pt-6 border-t border-[#E5E7E2]">
            <div data-field-error={Boolean(errors.termsAccepted)}>
              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.termsAccepted}
                  onChange={(e) => {
                    setForm({ ...form, termsAccepted: e.target.checked });
                    setErrors({ ...errors, termsAccepted: undefined });
                  }}
                  className="mt-1 w-4 h-4 accent-[#1E4D2B] rounded cursor-pointer"
                />
                <span className="text-sm text-[#37473C] leading-relaxed">
                  I agree to the Dream Adventure Camp{' '}
                  <button
                    type="button"
                    onClick={() => setShowTermsModal(true)}
                    className="font-semibold text-[#1E4D2B] underline hover:text-[#0F2417] cursor-pointer"
                  >
                    Terms and Conditions
                  </button>{' '}
                  including safety briefings, Leave No Trace rules, and instructor
                  guidance during all outdoor activities.{' '}
                  <span className="text-[#6E472B]">*</span>
                </span>
              </label>
              {errors.termsAccepted && (
                <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#54341E] pl-7">
                  <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                  {errors.termsAccepted}
                </p>
              )}
            </div>

            <div data-field-error={Boolean(errors.privacyAccepted)}>
              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.privacyAccepted}
                  onChange={(e) => {
                    setForm({ ...form, privacyAccepted: e.target.checked });
                    setErrors({ ...errors, privacyAccepted: undefined });
                  }}
                  className="mt-1 w-4 h-4 accent-[#1E4D2B] rounded cursor-pointer"
                />
                <span className="text-sm text-[#37473C] leading-relaxed">
                  <strong>Privacy Consent:</strong> I consent to Dream Adventure
                  Camp storing my registration, emergency contact, and optional
                  medical details securely in Firebase strictly for camp
                  coordination and participant safety.{' '}
                  <span className="text-[#6E472B]">*</span>
                </span>
              </label>
              {errors.privacyAccepted && (
                <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#54341E] pl-7">
                  <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                  {errors.privacyAccepted}
                </p>
              )}
            </div>
          </div>

          <div className="pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-xs text-[#4A594F]">
              Fields marked with <span className="text-[#6E472B]">*</span> are
              required.
            </p>
            <button
              type="submit"
              disabled={submitting}
              className="px-7 py-3.5 rounded-lg bg-[#1E4D2B] text-white text-sm font-semibold hover:bg-[#163320] transition-colors cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed whitespace-nowrap shrink-0"
            >
              {submitting
                ? 'Submitting Registration...'
                : user
                  ? 'Submit Registration'
                  : 'Sign in with Google & Submit Registration'}
            </button>
          </div>
        </form>
      </div>

      {/* Terms & Conditions Modal */}
      {showTermsModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="terms-modal-title"
          className="fixed inset-0 z-50 bg-[#0F2417]/80 flex items-center justify-center p-4"
          onClick={() => setShowTermsModal(false)}
        >
          <div
            className="bg-[#FAF7F0] border border-[#D8DCD4] rounded-2xl max-w-lg w-full p-6 sm:p-8 space-y-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 pb-3 border-b border-[#D8DCD4]">
              <h3
                id="terms-modal-title"
                className="font-display text-xl font-bold text-[#0F2417]"
              >
                Camp Terms &amp; Safety Guidelines
              </h3>
              <button
                type="button"
                onClick={() => setShowTermsModal(false)}
                aria-label="Close terms"
                className="w-9 h-9 rounded-lg border border-[#D8DCD4] bg-white text-[#0F2417] flex items-center justify-center hover:bg-[#E5E7E2] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <ul className="space-y-3 text-sm text-[#37473C] leading-relaxed list-disc pl-5">
              <li>
                All participants must attend mandatory safety briefings and wear
                provided helmets, harnesses, and life vests during rope, cliff,
                and water activities.
              </li>
              <li>
                Dream Adventure Camp is a strictly alcohol-free, smoke-free, and
                zero single-use plastic eco-wilderness zone.
              </li>
              <li>
                Accurate disclosure of medical conditions ensures instructors can
                tailor trail pacing and keep emergency support prepared.
              </li>
              <li>
                Camp schedules may adjust safely in response to monsoon rainfall
                or forest department advisories in Tamil Nadu.
              </li>
            </ul>
            <div className="pt-2 flex justify-end">
              <button
                type="button"
                onClick={() => setShowTermsModal(false)}
                className="px-5 py-2.5 rounded-lg bg-[#1E4D2B] text-white text-sm font-semibold hover:bg-[#163320] cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
