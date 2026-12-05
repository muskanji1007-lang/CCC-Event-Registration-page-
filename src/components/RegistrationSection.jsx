import React, { useState } from 'react';
import { Receipt, Search } from 'lucide-react';
import RegistrationTypeSelector from './RegistrationTypeSelector';
import ParticipantForm from './ParticipantForm';
import OtpVerification from './OtpVerification';
import RegistrationReview from './RegistrationReview';
import RegistrationSuccess from './RegistrationSuccess';
import FormField from './FormField';
import { inputBaseClass } from '../utils/formStyles';
import LoadingButton from './LoadingButton';
import {
  createEmptyParticipant,
  validateFullName,
  validateRegistrationForm,
  validateStudentNumber,
  validateTeamName,
} from '../utils/validation';
import { apiService, buildRegistrationPayload } from '../services/apiService';

const STEPS = [
  { key: 'details', number: '01', label: 'Details' },
  { key: 'otp', number: '02', label: 'Verify Email' },
  { key: 'review', number: '03', label: 'Review' },
  { key: 'success', number: '04', label: 'Confirmed' },
];

export default function RegistrationSection() {
  const [step, setStep] = useState('details');
  const [registrationType, setRegistrationType] = useState('solo');
  const [teamName, setTeamName] = useState('');
  const [leader, setLeader] = useState(() => createEmptyParticipant(true));
  const [teammate, setTeammate] = useState(() => createEmptyParticipant(false));

  const [formErrors, setFormErrors] = useState({
    teamName: '',
    leader: {},
    teammate: {},
  });
  const [stepError, setStepError] = useState('');

  const [leaderEmailLoading, setLeaderEmailLoading] = useState(false);
  const [leaderEmailError, setLeaderEmailError] = useState('');
  const [teammateEmailLoading, setTeammateEmailLoading] = useState(false);
  const [teammateEmailError, setTeammateEmailError] = useState('');

  const [proceedingToOtp, setProceedingToOtp] = useState(false);
  const [reviewLoading, setReviewLoading] = useState(false);
  const [reviewError, setReviewError] = useState('');
  const [reviewData, setReviewData] = useState(null);

  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [submissionResult, setSubmissionResult] = useState(null);

  // Standalone Receipt Lookup panel
  const [showReceiptLookup, setShowReceiptLookup] = useState(false);
  const [lookupRegId, setLookupRegId] = useState('');
  const [lookupStudentNumber, setLookupStudentNumber] = useState('');
  const [lookupLoading, setLookupLoading] = useState(false);
  const [lookupError, setLookupError] = useState('');
  const [lookupResult, setLookupResult] = useState(null);

  const updateParticipantField = (role, field, value) => {
    const setter = role === 'leader' ? setLeader : setTeammate;
    const clearEmailError =
      role === 'leader' ? setLeaderEmailError : setTeammateEmailError;

    setter((prev) => {
      const next = { ...prev, [field]: value };
      // If name or studentNumber changes, invalidate previously generated/verified email
      if (field === 'fullName' || field === 'studentNumber') {
        next.collegeEmail = '';
        next.emailVerified = false;
      }
      return next;
    });

    if (field === 'fullName' || field === 'studentNumber') {
      clearEmailError('');
    }

    setFormErrors((prev) => ({
      ...prev,
      [role]: {
        ...prev[role],
        [field]: '',
      },
    }));
    setStepError('');
  };

  const generateEmailForRole = async (role) => {
    const target = role === 'leader' ? leader : teammate;
    const setTarget = role === 'leader' ? setLeader : setTeammate;
    const setLoading =
      role === 'leader' ? setLeaderEmailLoading : setTeammateEmailLoading;
    const setEmailErr =
      role === 'leader' ? setLeaderEmailError : setTeammateEmailError;

    const nameErr = validateFullName(target.fullName);
    const numErr = validateStudentNumber(target.studentNumber);
    if (nameErr || numErr) {
      setFormErrors((prev) => ({
        ...prev,
        [role]: {
          ...prev[role],
          ...(nameErr ? { fullName: nameErr } : {}),
          ...(numErr ? { studentNumber: numErr } : {}),
        },
      }));
      return null;
    }

    setLoading(true);
    setEmailErr('');

    try {
      const res = await apiService.generateCollegeEmail(
        target.fullName,
        target.studentNumber
      );
      const generatedEmail = res.email;
      setTarget((prev) => ({
        ...prev,
        collegeEmail: generatedEmail,
        emailVerified:
          prev.collegeEmail === generatedEmail ? prev.emailVerified : false,
      }));
      return generatedEmail;
    } catch (err) {
      setEmailErr(err.message || 'Could not generate college email.');
      return null;
    } finally {
      setLoading(false);
    }
  };

  const handleDetailsSubmit = async (e) => {
    e.preventDefault();
    setStepError('');

    const { hasErrors, errors } = validateRegistrationForm({
      registrationType,
      teamName,
      leader,
      teammate,
    });

    if (hasErrors) {
      setFormErrors(errors);
      setStepError('Please resolve the highlighted validation errors before continuing.');
      return;
    }

    setProceedingToOtp(true);

    try {
      let resolvedLeaderEmail = leader.collegeEmail;
      if (!resolvedLeaderEmail) {
        resolvedLeaderEmail = await generateEmailForRole('leader');
        if (!resolvedLeaderEmail) {
          setProceedingToOtp(false);
          return;
        }
      }

      if (registrationType === 'team') {
        let resolvedTeammateEmail = teammate.collegeEmail;
        if (!resolvedTeammateEmail) {
          resolvedTeammateEmail = await generateEmailForRole('teammate');
          if (!resolvedTeammateEmail) {
            setProceedingToOtp(false);
            return;
          }
        }
      }

      setReviewError('');
      setStep('otp');
    } finally {
      setProceedingToOtp(false);
    }
  };

  const handleProceedToReview = async () => {
    setReviewLoading(true);
    setReviewError('');

    try {
      const payload = buildRegistrationPayload({
        registrationType,
        teamName,
        leader,
        teammate,
      });

      const res = await apiService.reviewRegistration(payload);
      setReviewData(res.reviewData || payload);
      setSubmitError('');
      setStep('review');
    } catch (err) {
      setReviewError(
        err.message || 'Unable to validate registration details for review.'
      );
    } finally {
      setReviewLoading(false);
    }
  };

  const handleConfirmSubmit = async () => {
    if (submitting) return;
    setSubmitting(true);
    setSubmitError('');

    try {
      const payload = buildRegistrationPayload({
        registrationType,
        teamName,
        leader,
        teammate,
      });

      const res = await apiService.submitRegistration(payload);
      setSubmissionResult(res);
      setStep('success');
    } catch (err) {
      setSubmitError(
        err.message || 'Final registration submission failed. Please try again.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleResetAll = () => {
    setStep('details');
    setRegistrationType('solo');
    setTeamName('');
    setLeader(createEmptyParticipant(true));
    setTeammate(createEmptyParticipant(false));
    setFormErrors({ teamName: '', leader: {}, teammate: {} });
    setStepError('');
    setLeaderEmailError('');
    setTeammateEmailError('');
    setReviewError('');
    setReviewData(null);
    setSubmitError('');
    setSubmissionResult(null);
  };

  const handleLookupReceipt = async (e) => {
    e.preventDefault();
    if (!lookupRegId.trim() || !lookupStudentNumber.trim()) {
      setLookupError('Please enter both Registration ID and Student Number.');
      return;
    }

    setLookupLoading(true);
    setLookupError('');
    setLookupResult(null);

    try {
      const res = await apiService.getRegistrationReceipt(
        lookupRegId,
        lookupStudentNumber
      );
      setLookupResult(res.registration || res);
    } catch (err) {
      setLookupError(err.message || 'No registration record found.');
    } finally {
      setLookupLoading(false);
    }
  };

  const activeStepIndex = STEPS.findIndex((s) => s.key === step);

  return (
    <section id="register" className="bg-[#181A1E]/40">
      <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col justify-between gap-4 border-b border-[#2A2E37] pb-6 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-[#B6E36A]">
              03 // EVENT REGISTRATION
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#F5F5F5] sm:text-3xl">
              Complete Your Registration
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setShowReceiptLookup((prev) => !prev)}
            className="inline-flex items-center gap-2 self-start rounded-md border border-[#2A2E37] bg-[#1C1F24] px-3.5 py-2 font-mono text-xs text-[#D1D5DB] transition-colors hover:border-[#373C47] hover:text-[#F5F5F5] sm:self-auto"
          >
            <Receipt className="h-3.5 w-3.5 text-[#B6E36A]" aria-hidden="true" />
            {showReceiptLookup ? 'Hide Receipt Lookup' : 'Check Existing Receipt'}
          </button>
        </div>

        {/* Receipt Lookup Drawer */}
        {showReceiptLookup && (
          <div className="mt-6 rounded-lg border border-[#2A2E37] bg-[#1C1F24] p-5 sm:p-6">
            <h3 className="text-sm font-semibold text-[#F5F5F5]">
              Retrieve Confirmed Registration Receipt
            </h3>
            <p className="mt-1 text-xs text-[#9CA3AF]">
              Enter your Registration ID (e.g. REG-839201-B12A) and Leader/Member Student Number.
            </p>

            <form
              onSubmit={handleLookupReceipt}
              className="mt-4 grid gap-3 sm:grid-cols-3 sm:items-end"
            >
              <FormField id="lookup-reg-id" label="Registration ID" required>
                <input
                  id="lookup-reg-id"
                  type="text"
                  value={lookupRegId}
                  onChange={(e) => setLookupRegId(e.target.value)}
                  placeholder="REG-XXXXXX-XXXX"
                  className={`${inputBaseClass(false)} font-mono`}
                />
              </FormField>

              <FormField id="lookup-student-number" label="Student Number" required>
                <input
                  id="lookup-student-number"
                  type="text"
                  inputMode="numeric"
                  maxLength={8}
                  value={lookupStudentNumber}
                  onChange={(e) =>
                    setLookupStudentNumber(e.target.value.replace(/\D/g, ''))
                  }
                  placeholder="e.g. 2512213"
                  className={`${inputBaseClass(false)} font-mono`}
                />
              </FormField>

              <LoadingButton
                type="submit"
                variant="secondary"
                loading={lookupLoading}
                loadingText="Searching..."
              >
                <span className="inline-flex items-center gap-1.5">
                  <Search className="h-3.5 w-3.5" aria-hidden="true" />
                  Fetch Receipt
                </span>
              </LoadingButton>
            </form>

            {lookupError && (
              <p role="alert" className="mt-3 text-xs text-rose-400 break-words">
                {lookupError}
              </p>
            )}

            {lookupResult && (
              <div className="mt-4 rounded-md border border-[#B6E36A]/30 bg-[#101113] p-4 text-xs">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#2A2E37] pb-2.5">
                  <span className="font-mono font-semibold text-[#B6E36A]">
                    {lookupResult.registrationId}
                  </span>
                  <span className="font-mono uppercase text-[#F5F5F5]">
                    {lookupResult.registrationType} · {lookupResult.registrationStatus}
                  </span>
                </div>
                <p className="mt-2.5 text-[#D1D5DB]">
                  Team: <strong className="text-[#F5F5F5]">{lookupResult.teamName}</strong>
                </p>
                {Array.isArray(lookupResult.members) && (
                  <div className="mt-3 grid gap-2 sm:grid-cols-2">
                    {lookupResult.members.map((m, idx) => (
                      <div
                        key={`${m.studentNumber}-${idx}`}
                        className="rounded border border-[#2A2E37] bg-[#181A1E] p-2.5"
                      >
                        <p className="font-medium text-[#F5F5F5]">
                          {m.fullName} ({m.isLeader ? 'Leader' : 'Teammate'})
                        </p>
                        <p className="font-mono text-[#9CA3AF]">
                          {m.studentNumber} · {m.branch}
                        </p>
                        <p className="break-all font-mono text-[#9CA3AF]">
                          {m.collegeEmail}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* Main Registration Card */}
        <div className="mt-8 rounded-lg border border-[#2A2E37] bg-[#1C1F24] p-5 sm:p-8">
          {/* Stepper */}
          <ol
            aria-label="Registration progress"
            className="grid grid-cols-2 gap-2 border-b border-[#2A2E37] pb-6 sm:grid-cols-4"
          >
            {STEPS.map((item, idx) => {
              const isActive = idx === activeStepIndex;
              const isCompleted = idx < activeStepIndex;

              return (
                <li
                  key={item.key}
                  className={`flex items-center gap-2.5 rounded-md border px-3 py-2 text-xs transition-colors ${
                    isActive
                      ? 'border-[#B6E36A]/60 bg-[#B6E36A]/10 text-[#F5F5F5]'
                      : isCompleted
                      ? 'border-[#2A2E37] bg-[#181A1E] text-[#B6E36A]'
                      : 'border-[#2A2E37]/60 bg-[#181A1E]/50 text-[#6B7280]'
                  }`}
                >
                  <span
                    className={`font-mono text-[11px] font-semibold ${
                      isActive || isCompleted ? 'text-[#B6E36A]' : 'text-[#6B7280]'
                    }`}
                  >
                    {item.number}
                  </span>
                  <span className="truncate font-medium">{item.label}</span>
                </li>
              );
            })}
          </ol>

          {/* Step Content */}
          <div className="mt-6">
            {step === 'details' && (
              <form onSubmit={handleDetailsSubmit} noValidate className="space-y-6">
                <div className="space-y-2">
                  <span className="block text-xs font-medium tracking-wide text-[#D1D5DB]">
                    Participation Mode <span className="text-[#B6E36A]">*</span>
                  </span>
                  <RegistrationTypeSelector
                    value={registrationType}
                    onChange={(nextType) => {
                      setRegistrationType(nextType);
                      setStepError('');
                    }}
                  />
                </div>

                <div className="rounded-lg border border-[#2A2E37] bg-[#181A1E] p-5 sm:p-6">
                  <FormField
                    id="team-name"
                    label={
                      registrationType === 'solo'
                        ? 'Team / Participant Alias'
                        : 'Team Name'
                    }
                    required
                    error={formErrors.teamName}
                    hint="Unique identifier for your entry (2–50 characters)"
                  >
                    <input
                      id="team-name"
                      type="text"
                      maxLength={50}
                      value={teamName}
                      onChange={(e) => {
                        setTeamName(e.target.value);
                        if (formErrors.teamName) {
                          setFormErrors((prev) => ({
                            ...prev,
                            teamName: validateTeamName(e.target.value),
                          }));
                        }
                        setStepError('');
                      }}
                      placeholder={
                        registrationType === 'solo'
                          ? 'e.g. SoloBuilders'
                          : 'e.g. NullPointers'
                      }
                      aria-invalid={Boolean(formErrors.teamName)}
                      className={inputBaseClass(Boolean(formErrors.teamName))}
                    />
                  </FormField>
                </div>

                <ParticipantForm
                  prefix="leader"
                  title={
                    registrationType === 'solo'
                      ? 'Participant Details'
                      : 'Team Leader Details'
                  }
                  badgeLabel={
                    registrationType === 'solo'
                      ? 'Solo // Team Leader'
                      : 'Member 01 // Team Leader'
                  }
                  participant={leader}
                  errors={formErrors.leader}
                  emailLoading={leaderEmailLoading}
                  emailError={leaderEmailError}
                  onChangeField={(field, val) =>
                    updateParticipantField('leader', field, val)
                  }
                  onGenerateEmail={() => generateEmailForRole('leader')}
                />

                {registrationType === 'team' && (
                  <ParticipantForm
                    prefix="teammate"
                    title="Teammate Details"
                    badgeLabel="Member 02 // Teammate"
                    participant={teammate}
                    errors={formErrors.teammate}
                    emailLoading={teammateEmailLoading}
                    emailError={teammateEmailError}
                    onChangeField={(field, val) =>
                      updateParticipantField('teammate', field, val)
                    }
                    onGenerateEmail={() => generateEmailForRole('teammate')}
                  />
                )}

                {stepError && (
                  <div
                    role="alert"
                    className="rounded-md border border-rose-500/40 bg-rose-500/10 px-4 py-3 text-sm text-rose-300 break-words"
                  >
                    {stepError}
                  </div>
                )}

                <div className="flex flex-col items-stretch justify-between gap-3 border-t border-[#2A2E37] pt-5 sm:flex-row sm:items-center">
                  <p className="text-xs text-[#9CA3AF]">
                    Official @akgec.ac.in email OTP verification follows in the next step.
                  </p>
                  <LoadingButton
                    type="submit"
                    variant="primary"
                    loading={proceedingToOtp}
                    loadingText="Preparing Verification..."
                  >
                    Continue to Email Verification
                  </LoadingButton>
                </div>
              </form>
            )}

            {step === 'otp' && (
              <OtpVerification
                registrationType={registrationType}
                leader={leader}
                teammate={teammate}
                onLeaderVerified={(verifiedEmail) =>
                  setLeader((prev) => ({
                    ...prev,
                    collegeEmail: verifiedEmail || prev.collegeEmail,
                    emailVerified: true,
                  }))
                }
                onTeammateVerified={(verifiedEmail) =>
                  setTeammate((prev) => ({
                    ...prev,
                    collegeEmail: verifiedEmail || prev.collegeEmail,
                    emailVerified: true,
                  }))
                }
                onBack={() => setStep('details')}
                onProceedToReview={handleProceedToReview}
                reviewLoading={reviewLoading}
                reviewError={reviewError}
              />
            )}

            {step === 'review' && (
              <RegistrationReview
                reviewData={reviewData}
                submitting={submitting}
                submitError={submitError}
                onEdit={() => setStep('details')}
                onConfirmSubmit={handleConfirmSubmit}
              />
            )}

            {step === 'success' && (
              <RegistrationSuccess
                result={submissionResult}
                onReset={handleResetAll}
              />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
