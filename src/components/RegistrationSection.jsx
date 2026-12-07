import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, Receipt, X } from 'lucide-react';
import RegistrationTypeSelector from './RegistrationTypeSelector';
import ParticipantForm from './ParticipantForm';
import OtpVerification from './OtpVerification';
import RegistrationReview from './RegistrationReview';
import RegistrationSuccess from './RegistrationSuccess';
import FormField from './FormField';
import LoadingButton from './LoadingButton';
import { inputBaseClass } from '../utils/formStyles';
import {
  createEmptyParticipant,
  validateFullName,
  validateRegistrationForm,
  validateStudentNumber,
  validateTeamName,
} from '../utils/validation';
import { apiService, buildRegistrationPayload } from '../services/apiService';
import { EVENT_CONFIG } from '../config/eventConfig';
import CccLogo from './CccLogo';

const STEPS = [
  { key: 'details', number: '01', label: 'Details' },
  { key: 'otp', number: '02', label: 'Verify Email' },
  { key: 'review', number: '03', label: 'Review' },
  { key: 'success', number: '04', label: 'Confirmed' },
];

export default function RegistrationSection({
  onBackHome,
  onOpenReceipt,
  isReceiptModalOpen = false,
}) {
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

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && !isReceiptModalOpen) {
        onBackHome?.();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onBackHome, isReceiptModalOpen]);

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

  const activeStepIndex = STEPS.findIndex((s) => s.key === step);
  const progressPercent = ((activeStepIndex + 1) / STEPS.length) * 100;

  return (
    <motion.section
      id="register"
      initial={{ opacity: 0, scale: 0.78, y: 48 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.8, y: 42 }}
      transition={{ type: 'spring', stiffness: 320, damping: 27, mass: 0.9 }}
      style={{ transformOrigin: '50% 80%' }}
      className="mx-auto w-full max-w-4xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8"
    >
      {/* Top Action Row */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex items-center gap-1.5 font-mono text-xs text-[#9A9AA2] transition-colors hover:text-[#E2C07D]"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Back to Home</span>
        </button>

        <button
          type="button"
          onClick={onOpenReceipt}
          className="inline-flex items-center gap-1.5 rounded-md border border-[#27272E] bg-[#141418] px-3 py-1.5 font-mono text-xs text-[#D4D3CE] transition-colors hover:border-[#E2C07D]/55 hover:text-[#F4F3EE]"
        >
          <Receipt className="h-3.5 w-3.5 text-[#E2C07D]" aria-hidden="true" />
          <span>Check Existing Receipt</span>
        </button>
      </div>

      {/* macOS-Style Floating Window Container */}
      <div className="overflow-hidden rounded-xl border border-[#27272E] bg-[#141418]/95 shadow-2xl backdrop-blur-md">
        {/* macOS Window Titlebar */}
        <div className="flex items-center justify-between border-b border-[#27272E] bg-[#111115] px-4 py-3 sm:px-5">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onBackHome}
              title="Close Registration Window"
              aria-label="Close registration window"
              className="group flex h-3.5 w-3.5 items-center justify-center rounded-full bg-[#FF5F56] text-[9px] font-bold text-[#4D0000] transition-transform hover:scale-110"
            >
              <span className="opacity-0 transition-opacity group-hover:opacity-100">×</span>
            </button>
            <button
              type="button"
              onClick={onBackHome}
              title="Minimize Registration Window"
              aria-label="Minimize registration window"
              className="group flex h-3.5 w-3.5 items-center justify-center rounded-full bg-[#FFBD2E] text-[9px] font-bold text-[#5C3D00] transition-transform hover:scale-110"
            >
              <span className="opacity-0 transition-opacity group-hover:opacity-100">–</span>
            </button>
            <span
              className="h-3.5 w-3.5 rounded-full bg-[#27C93F]/80"
              aria-hidden="true"
            />
          </div>

          <div className="flex items-center gap-2">
            <CccLogo className="h-4 w-4" />
            <span className="font-mono text-[11px] font-medium text-[#D4D3CE]">
              {EVENT_CONFIG.societyShort} · Registration Desk
            </span>
          </div>

          <div className="flex items-center gap-2">
            <span className="hidden rounded border border-[#27272E] bg-[#1A1A20] px-2 py-0.5 font-mono text-[10px] text-[#E2C07D] sm:inline-block">
              Step {STEPS[activeStepIndex]?.number}/04
            </span>
            <button
              type="button"
              onClick={onBackHome}
              aria-label="Close desk"
              className="rounded p-1 text-[#9A9AA2] transition-colors hover:text-[#F4F3EE]"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Animated Progress Bar */}
        <div className="h-1 w-full bg-[#0B0B0D]">
          <motion.div
            className="h-full bg-[#E2C07D]"
            initial={{ width: '25%' }}
            animate={{ width: `${progressPercent}%` }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
          />
        </div>

        <div className="p-5 sm:p-8">
          {/* Sub-header inside Window */}
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h1 className="text-lg font-bold tracking-tight text-[#F4F3EE] sm:text-xl">
                {EVENT_CONFIG.eventName}
              </h1>
              <p className="mt-0.5 text-xs text-[#9A9AA2]">
                {EVENT_CONFIG.societyName}, {EVENT_CONFIG.collegeShort}
              </p>
            </div>
            <span className="rounded border border-[#E2C07D]/35 bg-[#E2C07D]/10 px-2.5 py-1 font-mono text-[11px] text-[#E2C07D]">
              Free · 1st Year (2026 Batch)
            </span>
          </div>

          {/* Stepper */}
          <ol
            aria-label="Registration progress"
            className="grid grid-cols-2 gap-2 border-b border-[#27272E] pb-6 sm:grid-cols-4"
          >
            {STEPS.map((item, idx) => {
              const isActive = idx === activeStepIndex;
              const isCompleted = idx < activeStepIndex;

              return (
                <li
                  key={item.key}
                  className={`flex items-center gap-2.5 rounded-md border px-3 py-2 text-xs transition-colors ${
                    isActive
                      ? 'border-[#E2C07D]/60 bg-[#E2C07D]/10 text-[#F4F3EE]'
                      : isCompleted
                      ? 'border-[#27272E] bg-[#111115] text-[#E2C07D]'
                      : 'border-[#27272E]/60 bg-[#111115]/50 text-[#6E6E77]'
                  }`}
                >
                  <span
                    className={`font-mono text-[11px] font-semibold ${
                      isActive || isCompleted ? 'text-[#E2C07D]' : 'text-[#6E6E77]'
                    }`}
                  >
                    {item.number}
                  </span>
                  <span className="truncate font-medium">{item.label}</span>
                </li>
              );
            })}
          </ol>

          {/* Animated Step Views */}
          <div className="mt-6">
            <AnimatePresence mode="wait">
              {step === 'details' && (
                <motion.form
                  key="step-details"
                  initial={{ opacity: 0, x: 14 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -14 }}
                  transition={{ duration: 0.22 }}
                  onSubmit={handleDetailsSubmit}
                  noValidate
                  className="space-y-6"
                >
                  <div className="space-y-2">
                    <span className="block text-xs font-medium tracking-wide text-[#D4D3CE]">
                      Participation Mode <span className="text-[#E2C07D]">*</span>
                    </span>
                    <RegistrationTypeSelector
                      value={registrationType}
                      onChange={(nextType) => {
                        setRegistrationType(nextType);
                        setStepError('');
                      }}
                    />
                  </div>

                  <div className="rounded-lg border border-[#27272E] bg-[#111115] p-5 sm:p-6">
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
                        ? 'Solo · Team Leader'
                        : 'Member 01 · Team Leader'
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

                  <AnimatePresence>
                    {registrationType === 'team' && (
                      <motion.div
                        key="teammate-panel"
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.22 }}
                      >
                        <ParticipantForm
                          prefix="teammate"
                          title="Teammate Details"
                          badgeLabel="Member 02 · Teammate"
                          participant={teammate}
                          errors={formErrors.teammate}
                          emailLoading={teammateEmailLoading}
                          emailError={teammateEmailError}
                          onChangeField={(field, val) =>
                            updateParticipantField('teammate', field, val)
                          }
                          onGenerateEmail={() => generateEmailForRole('teammate')}
                        />
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {stepError && (
                    <div
                      role="alert"
                      className="rounded-md border border-rose-500/40 bg-rose-500/10 px-4 py-3 text-sm text-rose-300 break-words"
                    >
                      {stepError}
                    </div>
                  )}

                  <div className="flex flex-col items-stretch justify-between gap-3 border-t border-[#27272E] pt-5 sm:flex-row sm:items-center">
                    <p className="text-xs text-[#9A9AA2]">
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
                </motion.form>
              )}

              {step === 'otp' && (
                <motion.div
                  key="step-otp"
                  initial={{ opacity: 0, x: 14 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -14 }}
                  transition={{ duration: 0.22 }}
                >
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
                </motion.div>
              )}

              {step === 'review' && (
                <motion.div
                  key="step-review"
                  initial={{ opacity: 0, x: 14 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -14 }}
                  transition={{ duration: 0.22 }}
                >
                  <RegistrationReview
                    reviewData={reviewData}
                    submitting={submitting}
                    submitError={submitError}
                    onEdit={() => setStep('details')}
                    onConfirmSubmit={handleConfirmSubmit}
                  />
                </motion.div>
              )}

              {step === 'success' && (
                <motion.div
                  key="step-success"
                  initial={{ opacity: 0, x: 14 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -14 }}
                  transition={{ duration: 0.22 }}
                >
                  <RegistrationSuccess
                    result={submissionResult}
                    onReset={handleResetAll}
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
