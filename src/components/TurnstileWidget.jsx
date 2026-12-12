import React, {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from 'react';

const TURNSTILE_SCRIPT_ID = 'cf-turnstile-script';
const TURNSTILE_SCRIPT_SRC =
  'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';

function ensureTurnstileScript() {
  if (typeof document === 'undefined' || window.turnstile) return;
  if (document.getElementById(TURNSTILE_SCRIPT_ID)) return;

  const script = document.createElement('script');
  script.id = TURNSTILE_SCRIPT_ID;
  script.src = TURNSTILE_SCRIPT_SRC;
  script.async = true;
  script.defer = true;
  document.head.appendChild(script);
}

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

    ensureTurnstileScript();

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
        className="flex min-h-[65px] items-center justify-center overflow-x-auto rounded-md border border-[#27272E] bg-[#0B0B0D] p-2"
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
