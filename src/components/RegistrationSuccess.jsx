import React, { useState } from 'react';
import { Check, CheckCircle2, Copy, FileText, Mail } from 'lucide-react';
import LoadingButton from './LoadingButton';
import { apiService } from '../services/apiService';

export default function RegistrationSuccess({ result, onReset }) {
  const registration = result?.registration || {};
  const leader = registration?.teamLeader || {};
  const confirmationEmailSent = result?.confirmationEmailSent;

  const [copied, setCopied] = useState(false);
  const [receiptLoading, setReceiptLoading] = useState(false);
  const [receiptError, setReceiptError] = useState('');
  const [receiptData, setReceiptData] = useState(null);

  const handleCopyId = async () => {
    if (!registration.registrationId) return;
    try {
      await navigator.clipboard.writeText(registration.registrationId);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  const handleFetchReceipt = async () => {
    if (!registration.registrationId || !leader.studentNumber) return;
    setReceiptLoading(true);
    setReceiptError('');

    try {
      const res = await apiService.getRegistrationReceipt(
        registration.registrationId,
        leader.studentNumber
      );
      setReceiptData(res.registration || res);
    } catch (err) {
      setReceiptError(err.message || 'Unable to retrieve registration receipt.');
    } finally {
      setReceiptLoading(false);
    }
  };

  const isTeam = registration.registrationType === 'team';

  return (
    <div className="space-y-6">
      <div className="rounded-lg border border-[#E2C07D]/45 bg-[#E2C07D]/10 p-5 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-start gap-3">
            <CheckCircle2
              className="mt-0.5 h-6 w-6 shrink-0 text-[#E2C07D]"
              aria-hidden="true"
            />
            <div>
              <span className="font-mono text-xs uppercase tracking-wider text-[#E2C07D]">
                Registration Confirmed
              </span>
              <h3 className="mt-1 text-xl font-bold text-[#F4F3EE]">
                {result?.message || 'Your registration is confirmed.'}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[#D4D3CE]">
                Keep your Registration ID safe for check-in and event updates.
              </p>
            </div>
          </div>

          <span className="rounded border border-[#E2C07D]/40 bg-[#0B0B0D] px-3 py-1 font-mono text-xs uppercase text-[#E2C07D]">
            {registration.registrationStatus || 'confirmed'}
          </span>
        </div>
      </div>

      {/* Registration ID & Summary */}
      <div className="rounded-lg border border-[#27272E] bg-[#111115] p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#27272E] pb-4">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-wider text-[#9A9AA2]">
              Registration ID
            </p>
            <p className="mt-1 font-mono text-lg font-bold tracking-wide text-[#E2C07D]">
              {registration.registrationId}
            </p>
          </div>
          <button
            type="button"
            onClick={handleCopyId}
            className="inline-flex items-center gap-1.5 rounded-md border border-[#27272E] bg-[#1A1A20] px-3 py-1.5 font-mono text-xs text-[#F4F3EE] transition-colors hover:border-[#E2C07D]/60"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-[#E2C07D]" aria-hidden="true" />
                Copied
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                Copy ID
              </>
            )}
          </button>
        </div>

        <dl className="mt-4 grid gap-4 text-sm sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <dt className="font-mono text-[11px] uppercase tracking-wider text-[#9A9AA2]">
              Registration Type
            </dt>
            <dd className="mt-1 font-medium capitalize text-[#F4F3EE]">
              {registration.registrationType} ({registration.membersCount || 1}{' '}
              {(registration.membersCount || 1) === 1 ? 'Member' : 'Members'})
            </dd>
          </div>
          <div>
            <dt className="font-mono text-[11px] uppercase tracking-wider text-[#9A9AA2]">
              Team Name
            </dt>
            <dd className="mt-1 break-words font-medium text-[#F4F3EE]">
              {registration.teamName}
            </dd>
          </div>
          <div>
            <dt className="font-mono text-[11px] uppercase tracking-wider text-[#9A9AA2]">
              Team Leader
            </dt>
            <dd className="mt-1 font-medium text-[#F4F3EE]">
              {leader.fullName} ({leader.studentNumber})
            </dd>
          </div>
        </dl>

        <div className="mt-5 flex items-start gap-2.5 rounded-md border border-[#27272E] bg-[#0B0B0D] p-3.5 text-xs text-[#D4D3CE]">
          <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#E2C07D]" aria-hidden="true" />
          <div className="space-y-1">
            {typeof confirmationEmailSent === 'boolean' && (
              <p className="font-medium text-[#F4F3EE]">
                Confirmation Email Status:{' '}
                <span className={confirmationEmailSent ? 'text-[#E2C07D]' : 'text-amber-300'}>
                  {confirmationEmailSent
                    ? `Dispatched to ${leader.collegeEmail || 'Team Leader'}`
                    : 'Pending / Deferred — use your Registration ID above as proof.'}
                </span>
              </p>
            )}
            <p className="text-[#9A9AA2]">
              {isTeam
                ? 'Note: Only the Team Leader receives the official confirmation email. Please share the Registration ID with your teammate.'
                : 'Your confirmation email has been directed to your verified AKGEC college email.'}
            </p>
          </div>
        </div>
      </div>

      {/* Optional Receipt Retrieval */}
      <div className="rounded-lg border border-[#27272E] bg-[#111115] p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h4 className="text-sm font-semibold text-[#F4F3EE]">Official Receipt Verification</h4>
            <p className="mt-0.5 text-xs text-[#9A9AA2]">
              Retrieve your live persisted record directly from the registration server.
            </p>
          </div>
          <LoadingButton
            type="button"
            variant="secondary"
            loading={receiptLoading}
            loadingText="Fetching..."
            onClick={handleFetchReceipt}
            className="text-xs"
          >
            <span className="inline-flex items-center gap-1.5">
              <FileText className="h-3.5 w-3.5" aria-hidden="true" />
              {receiptData ? 'Refresh Receipt' : 'View Full Receipt'}
            </span>
          </LoadingButton>
        </div>

        {receiptError && (
          <p role="alert" className="mt-3 text-xs text-rose-400 break-words">
            {receiptError}
          </p>
        )}

        {receiptData && (
          <div className="mt-4 space-y-3 border-t border-[#27272E] pt-4">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="font-mono text-[#9A9AA2]">
                Receipt ID: <strong className="text-[#F4F3EE]">{receiptData.registrationId}</strong>
              </span>
              <span className="font-mono text-[#E2C07D]">
                Status: {receiptData.registrationStatus}
              </span>
            </div>
            {Array.isArray(receiptData.members) && (
              <div className="grid gap-3 sm:grid-cols-2">
                {receiptData.members.map((member, idx) => (
                  <div
                    key={`${member.studentNumber}-${idx}`}
                    className="rounded border border-[#27272E] bg-[#0B0B0D] p-3 text-xs"
                  >
                    <p className="font-semibold text-[#F4F3EE]">
                      {member.fullName}{' '}
                      <span className="font-mono text-[11px] text-[#E2C07D]">
                        ({member.isLeader ? 'Leader' : 'Teammate'})
                      </span>
                    </p>
                    <p className="mt-1 font-mono text-[#9A9AA2]">{member.studentNumber}</p>
                    <p className="mt-0.5 break-all font-mono text-[#9A9AA2]">
                      {member.collegeEmail}
                    </p>
                    <p className="mt-0.5 text-[#9A9AA2]">
                      {member.branch} · {member.residence}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      <div className="flex justify-end border-t border-[#27272E] pt-4">
        <LoadingButton type="button" variant="ghost" onClick={onReset}>
          Start Another Registration
        </LoadingButton>
      </div>
    </div>
  );
}
