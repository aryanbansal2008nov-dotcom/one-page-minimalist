
import { useEffect, useState } from "react";

const OAuthCallback = () => {
  const [copied, setCopied] = useState("");

  const params = new URLSearchParams(window.location.search);
  const code = params.get("code") || "";
  const state = params.get("state") || "";
  const error = params.get("error") || "";
  const errorDescription = params.get("error_description") || "";

  const copyValue = async (name: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(name);
      setTimeout(() => setCopied(""), 2000);
    } catch {
      setCopied("");
    }
  };

  useEffect(() => {
    document.title = "Infinite Flight Authorisation | Riyadh Air Virtual";
  }, []);

  return (
    <main className="min-h-screen bg-background text-foreground flex items-center justify-center p-6">
      <section className="w-full max-w-xl rounded-2xl border bg-card p-8 shadow-lg">
        <h1 className="text-2xl font-bold mb-2">
          Infinite Flight Authorisation
        </h1>

        <p className="text-muted-foreground mb-6">
          Copy the values below into the Discord bot command
          /if_oauth_complete.
        </p>

        {error ? (
          <div className="rounded-lg border border-red-500 p-4">
            <h2 className="font-semibold text-red-500">Authorisation failed</h2>
            <p>{error}</p>
            <p>{errorDescription}</p>
          </div>
        ) : (
          <>
            {[
              { name: "code", value: code },
              { name: "state", value: state },
            ].map((item) => (
              <div key={item.name} className="mb-5">
                <label className="block font-semibold mb-2">
                  {item.name.toUpperCase()}
                </label>
                <textarea
                  readOnly
                  value={item.value}
                  rows={3}
                  className="w-full rounded-lg border bg-muted p-3 text-sm break-all"
                />
                <button
                  onClick={() => copyValue(item.name, item.value)}
                  disabled={!item.value}
                  className="mt-2 rounded-lg bg-primary text-primary-foreground px-4 py-2 disabled:opacity-50"
                >
                  {copied === item.name ? "Copied!" : `Copy ${item.name}`}
                </button>
              </div>
            ))}

            {!code || !state ? (
              <p className="text-red-500">
                Missing authorisation code or state. Please restart sign-in.
              </p>
            ) : (
              <p className="text-sm text-green-600">
                Authorisation response received. Submit both values to Discord.
              </p>
            )}
          </>
        )}
      </section>
    </main>
  );
};

export default OAuthCallback;
