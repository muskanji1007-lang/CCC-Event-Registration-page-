import React, { useEffect, useRef, useState } from 'react';
import { CheckCircle2, Clock, MailCheck, ShieldCheck } from 'lucide-react';
import TurnstileWidget from './TurnstileWidget';
import LoadingButton from './LoadingButton';
import { apiService } from '../services/apiService';

function ParticipantOtpCard({ label, participant, onVerified }) {
  const [turnstileToken, setTurnstileToken] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [otpValue, setOtpValue] = useState('');
  const [sentEmail, setSentEmail] = useState(participant.collegeEmail || '');
  const [sending, setSending] = useState(false);
  const [verifying, setVerifying] = useState(false);
  const [cooldown, setCooldown] = useState(0);
  const [statusMessage, setStatusMessage] = useState('');
  const [error, setError] = useState('');

  const turnstileRef = useRef(null);

  useEffect(() => {
    setSentEmail(participant.collegeEmail || '');
  }, [participant.collegeEmail]);

  useEffect(() => {
    if (cooldown <= 0) return undefined;
    const timer = setTimeout(() => {
      setCooldown((prev) => Math.max(0, prev - 1));
    }, 1000);
    return () => clearTimeout(timer);
  }, [cooldown]);

  const resetTurnstile = () => {
    setTurnstileToken('');
    turnstileRef.current?.reset();
  };

  const handleSendOrResend = async (isResend) => {
    if (!turnstileToken) {
      setError('Please complete the security CAPTCHA check before requesting an OTP.');
      return;
    }

    setSending(true);
    setError('');
    setStatusMessage('');

    try {
      const requestFn = isResend ? apiService.resendOtp : apiService.sendOtp;
      const res = await requestFn({
        fullName: participant.fullName,
        studentNumber: participant.studentNumber,
        email: participant.collegeEmail,
        turnstileToken,
      });

      const verifiedTargetEmail = res.email || participant.collegeEmail;
      setSentEmail(verifiedTargetEmail);
      setOtpSent(true);
      setCooldown(60);
      setStatusMessage(
        res.message ||
          `A 6-digit verification code has been sent to ${verifiedTargetEmail}. Valid for 5 minutes.`
      );
      resetTurnstile();
    } catch (err) {
      setError(err.message || 'Failed to send verification OTP.');
      resetTurnstile();
    } finally {
      setSending(false);
    }
  };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    const cleanedOtp = otpValue.trim();
    if (!/^\d{6}$/.test(cleanedOtp)) {
      setError('Please enter a valid 6-digit numeric verification code.');
      return;
    }

    setVerifying(true);
    setError('');

    try {
      const res = await apiService.verifyOtp({
        email: sentEmail,
        otp: cleanedOtp,
      });
      setStatusMessage(res.message || 'College email verified successfully.');
      onVerified(res.email || sentEmail);
    } catch (err) {
      setError(err.message || 'OTP verification failed. Please check the code and try again.');
    } finally {
      setVerifying(false);
    }
  };

  if (participant.emailVerified) {
    return (
      <div className="rounded-lg border border-[#B6E36A]/40 bg-[#181A1E] p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-wider text-[#B6E36A]">
              {label}
            </span>
            <h4 className="mt-1 text-base font-semibold text-[#F5F5F5]">
              {participant.fullName}
            </h4>
            <p className="mt-0.5 break-all font-mono text-xs text-[#9CA3AF]">
              {participant.collegeEmail}
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded border border-[#B6E36A]/40 bg-[#B6E36A]/10 px-3 py-1.5 font-mono text-xs font-medium text-[#B6E36A]">
            <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
            Email Verified
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-lg border border-[#2A2E37] bg-[#181A1E] p-5 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-2 border-b border-[#2A2E37] pb-4">
        <div className="min-w-0">
          <span className="font-mono text-[11px] uppercase tracking-wider text-[#B6E36A]">
            {label}
          </span>
          <h4 className="mt-1 text-base font-semibold text-[#F5F5F5]">
            {participant.fullName} ({participant.studentNumber})
          </h4>
          <p className="mt-0.5 break-all font-mono text-xs text-[#9CA3AF]">
            {sentEmail}
          </p>
        </div>
        <span className="inline-flex items-center gap-1 rounded border border-[#2A2E37] bg-[#202329] px-2.5 py-1 font-mono text-[11px] text-[#9CA3AF]">
          <ShieldCheck className="h-3.5 w-3.5 text-[#B6E36A]" aria-hidden="true" />
          Turnstile + OTP
        </span>
      </div>

      <div className="mt-5 space-y-4">
        <div>
          <p className="mb-2 text-xs text-[#9CA3AF]">
            {otpSent
              ? 'Solve a fresh security check if you need to resend a new OTP.'
              : 'Complete the security verification below to dispatch a 6-digit OTP to your college inbox.'}
          </p>

          <TurnstileWidget
            ref={turnstileRef}
            onVerify={(token) => {
              setTurnstileToken(token);
              setError('');
            }}
            onExpire={() => setTurnstileToken('')}
            onError={() => {
              setTurnstileToken('');
              setError('CAPTCHA check encountered an error. Please try again.');
            }}
          />
        </div>

        {!otpSent ? (
          <LoadingButton
            type="button"
            variant="primary"
            loading={sending}
            loadingText="Sending OTP..."
            disabled={!turnstileToken}
            onClick={() => handleSendOrResend(false)}
            className="w-full"
          >
            Send 6-Digit Verification OTP
          </LoadingButton>
        ) : (
          <div className="space-y-4">
            <div className="rounded-md border border-[#B6E36A]/30 bg-[#B6E36A]/10 p-3 text-xs text-[#E5E7EB]">
              <div className="flex items-start gap-2">
                <MailCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#B6E36A]" aria-hidden="true" />
                <div>
                  <p className="font-medium text-[#F5F5F5]">
                    {statusMessage || `6-digit OTP sent to ${sentEmail}.`}
                  </p>
                  <p className="mt-1 flex items-center gap-1.5 text-[#9CA3AF]">
                    <Clock className="h-3 w-3" aria-hidden="true" />
                    Code expires in 5 minutes and is single-use.
                  </p>
                </div>
              </div>
            </div>

            <form onSubmit={handleVerifyOtp} className="space-y-3">
              <div>
                <label
                  htmlFor={`otp-input-${participant.studentNumber}`}
                  className="mb-1.5 block text-xs font-medium text-[#D1D5DB]"
                >
                  Enter 6-Digit OTP <span className="text-[#B6E36A]">*</span>
                </label>
                <input
                  id={`otp-input-${participant.studentNumber}`}
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  value={otpValue}
                  onChange={(e) =>
                    setOtpValue(e.target.value.replace(/\D/g, '').slice(0, 6))
                  }
                  placeholder="000000"
                  autoComplete="one-time-code"
                  className="w-full rounded-md border border-[#2A2E37] bg-[#101113] px-4 py-3 text-center font-mono text-xl tracking-[0.4em] text-[#F5F5F5] placeholder-[#373C47] focus:border-[#B6E36A] focus:outline-none"
                />
              </div>

              <div className="flex flex-col gap-2.5 sm:flex-row">
                <LoadingButton
                  type="submit"
                  variant="primary"
                  loading={verifying}
                  loadingText="Verifying..."
                  disabled={otpValue.length !== 6}
                  className="flex-1"
                >
                  Verify OTP
                </LoadingButton>

                <LoadingButton
                  type="button"
                  variant="secondary"
                  loading={sending}
                  loadingText="Resending..."
                  disabled={cooldown > 0 || !turnstileToken}
                  onClick={() => handleSendOrResend(true)}
                  className="sm:w-48"
                >
                  {cooldown > 0 ? `Resend in ${cooldown}s` : 'Resend OTP'}
                </LoadingButton>
              </div>
            </form>
          </div>
        )}

        {error && (
          <div
            role="alert"
            className="rounded-md border border-rose-500/40 bg-rose-500/10 px-3.5 py-2.5 text-xs text-rose-300 break-words"
          >
            {error}
          </div>
        )}
      </div>
    </div>
  );
}

export default function OtpVerification({
  registrationType,
  leader,
  teammate,
  onLeaderVerified,
  onTeammateVerified,
  onBack,
  onProceedToReview,
  reviewLoading = false,
  reviewError = '',
}) {
  const allVerified =
    leader.emailVerified && (registrationType === 'solo' || teammate.emailVerified);

  return (
    <div className="space-y-6">
      <div className="rounded-md border border-[#2A2E37] bg-[#181A1E] px-4 py-3 text-xs leading-relaxed text-[#9CA3AF]">
        {registrationType === 'team'
          ? 'Both the Team Leader and Teammate must independently complete the CAPTCHA and verify the 6-digit OTP sent to their respective AKGEC email.'
          : 'Complete the security CAPTCHA and verify the 6-digit OTP sent to your official AKGEC email before reviewing your submission.'}
      </div>

      <div className="space-y-4">
        <ParticipantOtpCard
          label={registrationType === 'solo' ? 'Participant (Team Leader)' : 'Member 01 // Team Leader'}
          participant={leader}
          onVerified={onLeaderVerified}
        />

        {registrationType === 'team' && (
          <ParticipantOtpCard
            label="Member 02 // Teammate"
            participant={teammate}
            onVerified={onTeammateVerified}
          />
        )}
      </div>

      {reviewError && (
        <div
          role="alert"
          className="rounded-md border border-rose-500/40 bg-rose-500/10 px-4 py-3 text-sm text-rose-300 break-words"
        >
          {reviewError}
        </div>
      )}

      <div className="flex flex-col-reverse gap-3 border-t border-[#2A2E37] pt-5 sm:flex-row sm:justify-between">
        <LoadingButton
          type="button"
          variant="ghost"
          disabled={reviewLoading}
          onClick={onBack}
        >
          Back to Edit Details
        </LoadingButton>

        <LoadingButton
          type="button"
          variant="primary"
          loading={reviewLoading}
          loadingText="Validating Review..."
          disabled={!allVerified}
          onClick={onProceedToReview}
        >
          Continue to Review
        </LoadingButton>
      </div>
    </div>
  );
}
