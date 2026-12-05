import React from 'react';
import { CheckCircle2, Mail, RefreshCw } from 'lucide-react';
import FormField from './FormField';
import { inputBaseClass } from '../utils/formStyles';
import LoadingButton from './LoadingButton';
import { BRANCHES, GENDERS, RESIDENCES } from '../utils/validation';

export default function ParticipantForm({
  prefix,
  title,
  badgeLabel,
  participant,
  errors = {},
  emailLoading = false,
  emailError = '',
  onChangeField,
  onGenerateEmail,
}) {
  const canGenerateEmail =
    participant.fullName.trim().length >= 2 &&
    /^(?:24|25)\d{5,6}$/.test(participant.studentNumber.trim());

  return (
    <div className="rounded-lg border border-[#2A2E37] bg-[#181A1E] p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#2A2E37] pb-4">
        <div>
          <h3 className="text-base font-semibold text-[#F5F5F5]">{title}</h3>
          <p className="mt-0.5 text-xs text-[#9CA3AF]">
            {participant.isLeader
              ? 'Official registration confirmation email will be sent to this participant.'
              : 'Must independently verify their @akgec.ac.in college email via OTP.'}
          </p>
        </div>
        <span
          className={`rounded border px-2.5 py-1 font-mono text-[11px] font-medium uppercase tracking-wider ${
            participant.isLeader
              ? 'border-[#B6E36A]/40 bg-[#B6E36A]/10 text-[#B6E36A]'
              : 'border-[#373C47] bg-[#202329] text-[#D1D5DB]'
          }`}
        >
          {badgeLabel}
        </span>
      </div>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <FormField
          id={`${prefix}-fullName`}
          label="Full Name"
          required
          error={errors.fullName}
          hint="Letters and spaces only (2–100 characters)"
        >
          <input
            id={`${prefix}-fullName`}
            type="text"
            value={participant.fullName}
            onChange={(e) => onChangeField('fullName', e.target.value)}
            placeholder="e.g. Siddharth Rajput"
            autoComplete="name"
            aria-invalid={Boolean(errors.fullName)}
            className={inputBaseClass(Boolean(errors.fullName))}
          />
        </FormField>

        <FormField
          id={`${prefix}-studentNumber`}
          label="Student Number"
          required
          error={errors.studentNumber}
          hint="Must start with 24 or 25 (7 or 8 digits)"
        >
          <input
            id={`${prefix}-studentNumber`}
            type="text"
            inputMode="numeric"
            maxLength={8}
            value={participant.studentNumber}
            onChange={(e) =>
              onChangeField('studentNumber', e.target.value.replace(/\D/g, ''))
            }
            placeholder="e.g. 2512213"
            aria-invalid={Boolean(errors.studentNumber)}
            className={`${inputBaseClass(Boolean(errors.studentNumber))} font-mono`}
          />
        </FormField>

        {/* Derived AKGEC College Email Box */}
        <div className="sm:col-span-2">
          <div className="rounded-md border border-[#2A2E37] bg-[#101113] p-3.5">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2 text-xs font-medium text-[#D1D5DB]">
                  <Mail className="h-3.5 w-3.5 text-[#B6E36A]" aria-hidden="true" />
                  <span>Official AKGEC College Email</span>
                  <span className="text-[#B6E36A]">*</span>
                </div>

                {participant.collegeEmail ? (
                  <div className="mt-1.5 flex flex-wrap items-center gap-2">
                    <span className="break-all font-mono text-sm text-[#F5F5F5]">
                      {participant.collegeEmail}
                    </span>
                    {participant.emailVerified ? (
                      <span className="inline-flex items-center gap-1 rounded bg-[#B6E36A]/15 px-2 py-0.5 font-mono text-[11px] text-[#B6E36A]">
                        <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                        Verified
                      </span>
                    ) : (
                      <span className="rounded bg-[#202329] px-2 py-0.5 font-mono text-[11px] text-[#9CA3AF]">
                        Pending OTP Verification
                      </span>
                    )}
                  </div>
                ) : (
                  <p className="mt-1 text-xs text-[#6B7280]">
                    Enter Full Name and Student Number, then generate your official @akgec.ac.in email from the server.
                  </p>
                )}
              </div>

              <LoadingButton
                type="button"
                variant="secondary"
                loading={emailLoading}
                loadingText="Generating..."
                disabled={!canGenerateEmail}
                onClick={onGenerateEmail}
                className="shrink-0 px-3.5 py-2 text-xs"
              >
                <span className="inline-flex items-center gap-1.5">
                  <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                  {participant.collegeEmail ? 'Regenerate Email' : 'Generate College Email'}
                </span>
              </LoadingButton>
            </div>

            {emailError && (
              <p role="alert" className="mt-2 text-xs text-rose-400 break-words">
                {emailError}
              </p>
            )}
          </div>
        </div>

        <FormField
          id={`${prefix}-phone`}
          label="Phone Number"
          required
          error={errors.phone}
          hint="10-digit mobile number"
        >
          <input
            id={`${prefix}-phone`}
            type="tel"
            inputMode="numeric"
            maxLength={10}
            value={participant.phone}
            onChange={(e) => onChangeField('phone', e.target.value.replace(/\D/g, ''))}
            placeholder="e.g. 9876543210"
            autoComplete="tel-national"
            aria-invalid={Boolean(errors.phone)}
            className={`${inputBaseClass(Boolean(errors.phone))} font-mono`}
          />
        </FormField>

        <FormField
          id={`${prefix}-branch`}
          label="Branch"
          required
          error={errors.branch}
        >
          <select
            id={`${prefix}-branch`}
            value={participant.branch}
            onChange={(e) => onChangeField('branch', e.target.value)}
            aria-invalid={Boolean(errors.branch)}
            className={inputBaseClass(Boolean(errors.branch))}
          >
            <option value="">Select branch</option>
            {BRANCHES.map((branch) => (
              <option key={branch} value={branch}>
                {branch}
              </option>
            ))}
          </select>
        </FormField>

        <FormField
          id={`${prefix}-gender`}
          label="Gender"
          required
          error={errors.gender}
        >
          <select
            id={`${prefix}-gender`}
            value={participant.gender}
            onChange={(e) => onChangeField('gender', e.target.value)}
            aria-invalid={Boolean(errors.gender)}
            className={inputBaseClass(Boolean(errors.gender))}
          >
            <option value="">Select gender</option>
            {GENDERS.map((gender) => (
              <option key={gender} value={gender}>
                {gender}
              </option>
            ))}
          </select>
        </FormField>

        <FormField
          id={`${prefix}-residence`}
          label="Residence"
          required
          error={errors.residence}
        >
          <select
            id={`${prefix}-residence`}
            value={participant.residence}
            onChange={(e) => onChangeField('residence', e.target.value)}
            aria-invalid={Boolean(errors.residence)}
            className={inputBaseClass(Boolean(errors.residence))}
          >
            <option value="">Select residence</option>
            {RESIDENCES.map((residence) => (
              <option key={residence} value={residence}>
                {residence}
              </option>
            ))}
          </select>
        </FormField>
      </div>
    </div>
  );
}
