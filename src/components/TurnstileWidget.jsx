import React, {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from 'react';

const TurnstileWidget = forwardRef(function TurnstileWidget(
  { onVerify, onExpire, onError },
  ref
) {
  const containerRef = useRef(null);
  const widgetIdRef = useRef(null);
  const callbacksRef = useRef({ onVerify, onExpire, onError });
  const [scriptFailed, setScriptFailed] = useState(false);

  const siteKey =
    import.meta.env.VITE_TURNSTILE_SITE_KEY || '1x00000000000000000000AA';

  useEffect(() => {
    callbacksRef.current = { onVerify, onExpire, onError };
  }, [onVerify, onExpire, onError]);

  const reset = () => {
    if (window.turnstile && widgetIdRef.current !== null) {
      try {
        window.turnstile.reset(widgetIdRef.current);
      } catch {
        // Ignore widget reset errors if unmounted
      }
    }
  };

  useImperativeHandle(ref, () => ({
    reset,
  }));

  useEffect(() => {
    let pollTimer = null;
    let attempts = 0;
    const MAX_ATTEMPTS = 80; // 8 seconds max wait for script

    const renderWidget = () => {
      if (window.turnstile && containerRef.current && widgetIdRef.current === null) {
        try {
          widgetIdRef.current = window.turnstile.render(containerRef.current, {
            sitekey: siteKey,
            action: 'otp_send',
            theme: 'dark',
            callback: (token) => {
              callbacksRef.current.onVerify?.(token);
            },
            'expired-callback': () => {
              callbacksRef.current.onExpire?.();
            },
            'error-callback': () => {
              callbacksRef.current.onError?.();
            },
          });
        } catch {
          callbacksRef.current.onError?.();
        }
      }
    };

    if (window.turnstile) {
      renderWidget();
    } else {
      pollTimer = setInterval(() => {
        attempts += 1;
        if (window.turnstile) {
          clearInterval(pollTimer);
          renderWidget();
        } else if (attempts >= MAX_ATTEMPTS) {
          clearInterval(pollTimer);
          setScriptFailed(true);
          callbacksRef.current.onError?.();
        }
      }, 100);
    }

    return () => {
      if (pollTimer) clearInterval(pollTimer);
      if (window.turnstile && widgetIdRef.current !== null) {
        try {
          window.turnstile.remove(widgetIdRef.current);
        } catch {
          // Ignore cleanup errors
        }
        widgetIdRef.current = null;
      }
    };
  }, [siteKey]);

  return (
    <div className="space-y-2">
      <div
        ref={containerRef}
        className="flex min-h-[65px] items-center justify-center overflow-x-auto rounded-md border border-[#2A2E37] bg-[#101113] p-2"
      />
      {scriptFailed && (
        <p role="alert" className="text-xs text-rose-400">
          Security verification script failed to load. Please check your network connection or disable ad-blockers and refresh.
        </p>
      )}
    </div>
  );
});

export default TurnstileWidget;
