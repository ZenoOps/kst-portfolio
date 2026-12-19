import { useEffect, useRef, useState } from "react";

interface Turnstile {
  render(container: HTMLElement, options: {
    sitekey: string;
    action: string;
    theme: string;
    size: string;
    callback: (token: string) => void;
    "expired-callback": () => void;
    "error-callback": () => void;
  }): string;
  remove(id: string): void;
}

interface Props {
  siteKey: string;
  onToken: (token: string) => void;
}

export function ContactVerification({ siteKey, onToken }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const api = window as Window & { turnstile?: Turnstile };
    let widget: string | undefined;
    const fail = () => {
      onToken("");
      setFailed(true);
    };
    const render = () => {
      if (!ref.current || !api.turnstile) return fail();
      widget = api.turnstile.render(ref.current, {
        sitekey: siteKey,
        action: "contact",
        theme: "dark",
        size: ref.current.clientWidth < 300 ? "compact" : "flexible",
        callback: (token) => {
          setFailed(false);
          onToken(token);
        },
        "expired-callback": () => onToken(""),
        "error-callback": fail,
      });
    };

    const script = document.createElement("script");
    if (api.turnstile) {
      render();
    } else {
      script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
      script.onload = render;
      script.onerror = fail;
      document.head.appendChild(script);
    }
    return () => {
      script.onload = script.onerror = null;
      script.remove();
      if (widget !== undefined) api.turnstile?.remove(widget);
    };
  }, [siteKey, onToken]);

  return (
    <div>
      <div ref={ref} className="flex justify-center" />
      {failed && (
        <p role="alert" className="text-center text-sm text-muted-foreground">
          Verification failed. Refresh the page or email me directly.
        </p>
      )}
    </div>
  );
}
