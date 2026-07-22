import { useState, type FormEvent } from "react";
import { Heart, Eye, EyeOff, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { t } from "@/lib/strings";

const EXPECTED_PIN = import.meta.env.VITE_APP_PIN ?? "";

interface PinGateProps {
  onUnlock: () => void;
}

export function PinGate({ onUnlock }: PinGateProps) {
  const [value, setValue] = useState("");
  const [show, setShow] = useState(false);
  const [error, setError] = useState(false);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    // If no PIN is configured in the env, let it through so we don't lock ourselves out
    if (!EXPECTED_PIN || value.trim() === EXPECTED_PIN) {
      onUnlock();
    } else {
      setError(true);
      setValue("");
    }
  }

  return (
    <div className="flex min-h-[100dvh] flex-col items-center justify-center px-6">
      <div className="w-full max-w-sm rounded-3xl border bg-card/80 p-8 shadow-lg backdrop-blur">
        <div className="mb-6 flex flex-col items-center text-center">
          <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
            <Heart className="h-8 w-8 fill-current" />
          </div>
          <h1 className="text-2xl font-extrabold text-foreground">
            {t.appTitle}
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">{t.pin.subtitle}</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3">
          <div className="relative">
            <Lock className="pointer-events-none absolute end-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              type={show ? "text" : "password"}
              inputMode="numeric"
              autoFocus
              value={value}
              onChange={(e) => {
                setValue(e.target.value);
                setError(false);
              }}
              placeholder={t.pin.placeholder}
              className="pe-10 text-center text-lg tracking-widest"
              aria-label={t.pin.title}
            />
            <button
              type="button"
              onClick={() => setShow((s) => !s)}
              className="absolute start-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
              aria-label={show ? t.pin.hide : t.pin.show}
            >
              {show ? (
                <EyeOff className="h-4 w-4" />
              ) : (
                <Eye className="h-4 w-4" />
              )}
            </button>
          </div>

          {error && (
            <p className="text-center text-sm font-semibold text-destructive">
              {t.pin.wrong}
            </p>
          )}

          <Button type="submit" size="lg" className="w-full">
            {t.pin.submit}
          </Button>
        </form>
      </div>
    </div>
  );
}
