import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Search, X } from 'lucide-react';
import FormField from './FormField';
import LoadingButton from './LoadingButton';
import { inputBaseClass } from '../utils/formStyles';
import { apiService } from '../services/apiService';

export default function ReceiptLookupModal({ open, onClose }) {
  const [regId, setRegId] = useState('');
  const [studentNumber, setStudentNumber] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState(null);

  useEffect(() => {
    if (!open) return undefined;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose?.();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  const handleLookup = async (e) => {
    e.preventDefault();
    if (!regId.trim() || !studentNumber.trim()) {
      setError('Please enter both Registration ID and Student Number.');
      return;
    }

    setLoading(true);
    setError('');
    setResult(null);

    try {
      const res = await apiService.getRegistrationReceipt(regId, studentNumber);
      setResult(res.registration || res);
    } catch (err) {
      setError(err.message || 'No matching registration record found.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="receipt-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
        >
          <motion.div
            key="receipt-modal-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="receipt-lookup-title"
            initial={{ opacity: 0, scale: 0.84, y: 28 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.86, y: 24 }}
            transition={{ type: 'spring', stiffness: 330, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg overflow-hidden rounded-xl border border-[#27272E] bg-[#141418] text-[#F4F3EE] shadow-2xl"
          >
            {/* macOS Style Modal Titlebar */}
            <div className="flex items-center justify-between border-b border-[#27272E] bg-[#111115] px-4 py-2.5">
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close receipt lookup"
                  className="h-3 w-3 rounded-full bg-[#FF5F56] transition-opacity hover:opacity-85"
                />
                <span className="h-3 w-3 rounded-full bg-[#FFBD2E]/60" aria-hidden="true" />
                <span className="h-3 w-3 rounded-full bg-[#27C93F]/60" aria-hidden="true" />
              </div>
              <span className="font-mono text-[11px] text-[#9A9AA2]">
                CCC · Receipt Verification
              </span>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close receipt dialog"
                className="rounded p-1 text-[#9A9AA2] transition-colors hover:text-[#F4F3EE]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="p-6">
              <h2
                id="receipt-lookup-title"
                className="text-lg font-bold text-[#F4F3EE]"
              >
                Check Existing Registration
              </h2>
              <p className="mt-1 text-xs text-[#9A9AA2]">
                Enter your Registration ID and 26-batch Student Number.
              </p>

              <form onSubmit={handleLookup} className="mt-5 space-y-4">
                <FormField id="modal-lookup-reg-id" label="Registration ID" required>
                  <input
                    id="modal-lookup-reg-id"
                    type="text"
                    value={regId}
                    onChange={(e) => setRegId(e.target.value)}
                    placeholder="REG-XXXXXX-XXXX"
                    className={`${inputBaseClass(false)} font-mono`}
                  />
                </FormField>

                <FormField id="modal-lookup-student-number" label="Student Number" required>
                  <input
                    id="modal-lookup-student-number"
                    type="text"
                    inputMode="numeric"
                    maxLength={8}
                    value={studentNumber}
                    onChange={(e) => setStudentNumber(e.target.value.replace(/\D/g, ''))}
                    placeholder="e.g. 2612213"
                    className={`${inputBaseClass(false)} font-mono`}
                  />
                </FormField>

                <LoadingButton
                  type="submit"
                  variant="primary"
                  loading={loading}
                  loadingText="Searching..."
                  className="w-full"
                >
                  <span className="inline-flex items-center gap-1.5">
                    <Search className="h-4 w-4" aria-hidden="true" />
                    Fetch Confirmed Receipt
                  </span>
                </LoadingButton>
              </form>

              {error && (
                <p
                  role="alert"
                  className="mt-4 rounded-md border border-rose-500/40 bg-rose-500/10 px-3.5 py-2.5 text-xs text-rose-300 break-words"
                >
                  {error}
                </p>
              )}

              {result && (
                <div className="mt-5 rounded-lg border border-[#E2C07D]/40 bg-[#0B0B0D] p-4 text-xs">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#27272E] pb-2.5">
                    <span className="font-mono font-semibold text-[#E2C07D]">
                      {result.registrationId}
                    </span>
                    <span className="font-mono uppercase text-[#F4F3EE]">
                      {result.registrationType} · {result.registrationStatus}
                    </span>
                  </div>
                  <p className="mt-2.5 text-[#D4D3CE]">
                    Team: <strong className="text-[#F4F3EE]">{result.teamName}</strong>
                  </p>
                  {Array.isArray(result.members) && (
                    <div className="mt-3 grid gap-2 sm:grid-cols-2">
                      {result.members.map((m, idx) => (
                        <div
                          key={`${m.studentNumber}-${idx}`}
                          className="rounded border border-[#27272E] bg-[#111115] p-2.5"
                        >
                          <p className="font-medium text-[#F4F3EE]">
                            {m.fullName} ({m.isLeader ? 'Leader' : 'Teammate'})
                          </p>
                          <p className="font-mono text-[#9A9AA2]">
                            {m.studentNumber} · {m.branch}
                          </p>
                          <p className="break-all font-mono text-[#9A9AA2]">
                            {m.collegeEmail}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
