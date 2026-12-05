import React from 'react';
import { CheckCircle2, Info, ShieldCheck } from 'lucide-react';
import LoadingButton from './LoadingButton';

export default function RegistrationReview({
  reviewData,
  submitting = false,
  submitError = '',
  onEdit,
  onConfirmSubmit,
}) {
  const members = reviewData?.members || [];
  const isTeam = reviewData?.registrationType === 'team';

  return (
    <div className="space-y-6">
      <div className="rounded-md border border-[#B6E36A]/30 bg-[#B6E36A]/10 p-4 text-xs leading-relaxed text-[#E5E7EB]">
        <div className="flex items-start gap-2.5">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#B6E36A]" aria-hidden="true" />
          <div className="space-y-1">
            <p className="font-semibold text-[#F5F5F5]">
              Pre-Flight Review — Registration Not Saved Yet
            </p>
            <p className="text-[#D1D5DB]">
              Participation is completely <span className="font-semibold text-[#B6E36A]">free</span> (zero registration fee). Please verify every field below before clicking Confirm &amp; Submit.
            </p>
          </div>
        </div>
      </div>

      {/* Summary Metadata */}
      <div className="grid gap-4 rounded-lg border border-[#2A2E37] bg-[#181A1E] p-5 sm:grid-cols-3">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-wider text-[#6B7280]">
            Registration Type
          </p>
          <p className="mt-1 text-sm font-semibold capitalize text-[#F5F5F5]">
            {reviewData?.registrationType} ({members.length}{' '}
            {members.length === 1 ? 'Participant' : 'Participants'})
          </p>
        </div>
        <div>
          <p className="font-mono text-[11px] uppercase tracking-wider text-[#6B7280]">
            Team Name
          </p>
          <p className="mt-1 break-words text-sm font-semibold text-[#F5F5F5]">
            {reviewData?.teamName}
          </p>
        </div>
        <div>
          <p className="font-mono text-[11px] uppercase tracking-wider text-[#6B7280]">
            Participation Fee
          </p>
          <p className="mt-1 font-mono text-sm font-semibold text-[#B6E36A]">
            Free (₹0)
          </p>
        </div>
      </div>

      {/* Participant Details */}
      <div className="space-y-4">
        {members.map((member, index) => (
          <div
            key={`${member.studentNumber}-${index}`}
            className="rounded-lg border border-[#2A2E37] bg-[#181A1E] p-5"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#2A2E37] pb-3">
              <div className="flex items-center gap-2.5">
                <span className="font-mono text-xs text-[#6B7280]">
                  0{index + 1}
                </span>
                <h4 className="text-sm font-semibold text-[#F5F5F5]">
                  {member.fullName}
                </h4>
                <span
                  className={`rounded border px-2 py-0.5 font-mono text-[11px] uppercase tracking-wider ${
                    member.isLeader
                      ? 'border-[#B6E36A]/40 bg-[#B6E36A]/10 text-[#B6E36A]'
                      : 'border-[#373C47] bg-[#202329] text-[#D1D5DB]'
                  }`}
                >
                  {member.isLeader ? 'Team Leader' : 'Teammate'}
                </span>
              </div>

              <span className="inline-flex items-center gap-1 font-mono text-xs text-[#B6E36A]">
                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                Email Verified
              </span>
            </div>

            <dl className="mt-4 grid gap-3 text-xs sm:grid-cols-2 lg:grid-cols-3">
              <div>
                <dt className="font-mono uppercase tracking-wider text-[#6B7280]">
                  Student Number
                </dt>
                <dd className="mt-1 font-mono text-sm text-[#F5F5F5]">
                  {member.studentNumber}
                </dd>
              </div>
              <div className="sm:col-span-2 lg:col-span-2">
                <dt className="font-mono uppercase tracking-wider text-[#6B7280]">
                  College Email
                </dt>
                <dd className="mt-1 break-all font-mono text-sm text-[#F5F5F5]">
                  {member.collegeEmail}
                </dd>
              </div>
              <div>
                <dt className="font-mono uppercase tracking-wider text-[#6B7280]">
                  Branch
                </dt>
                <dd className="mt-1 text-sm text-[#D1D5DB]">{member.branch}</dd>
              </div>
              <div>
                <dt className="font-mono uppercase tracking-wider text-[#6B7280]">
                  Phone
                </dt>
                <dd className="mt-1 font-mono text-sm text-[#D1D5DB]">{member.phone}</dd>
              </div>
              <div>
                <dt className="font-mono uppercase tracking-wider text-[#6B7280]">
                  Gender / Residence
                </dt>
                <dd className="mt-1 text-sm text-[#D1D5DB]">
                  {member.gender} · {member.residence}
                </dd>
              </div>
            </dl>
          </div>
        ))}
      </div>

      {isTeam && (
        <div className="flex items-start gap-2.5 rounded-md border border-[#2A2E37] bg-[#181A1E] px-4 py-3 text-xs text-[#9CA3AF]">
          <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#B6E36A]" aria-hidden="true" />
          <p>
            Official registration confirmation email is sent strictly to the{' '}
            <span className="font-medium text-[#F5F5F5]">Team Leader</span>. Your teammate will not receive a separate confirmation email.
          </p>
        </div>
      )}

      {submitError && (
        <div
          role="alert"
          className="rounded-md border border-rose-500/40 bg-rose-500/10 px-4 py-3 text-sm text-rose-300 break-words"
        >
          {submitError}
        </div>
      )}

      <div className="flex flex-col-reverse gap-3 border-t border-[#2A2E37] pt-5 sm:flex-row sm:justify-between">
        <LoadingButton
          type="button"
          variant="ghost"
          disabled={submitting}
          onClick={onEdit}
        >
          Edit Details
        </LoadingButton>

        <LoadingButton
          type="button"
          variant="primary"
          loading={submitting}
          loadingText="Confirming Registration..."
          onClick={onConfirmSubmit}
        >
          Confirm &amp; Submit Registration
        </LoadingButton>
      </div>
    </div>
  );
}
