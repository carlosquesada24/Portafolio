"use client";

import { useId, useRef, useState, type FormEvent } from "react";

export type EmailCtaProps = {
  title: string;
  description: string;
  buttonLabel?: string;
  placeholder?: string;
  /**
   * Punto de integración para conectar un servicio de envío real.
   * Si no se proporciona, la confirmación es solo local y no se hace red.
   */
  onSubmit?: (email: string) => void | Promise<void>;
};

type FormStatus = "idle" | "submitting" | "success" | "error";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function EmailCta({
  title,
  description,
  buttonLabel = "Aceptar",
  placeholder = "tu@correo.com",
  onSubmit,
}: EmailCtaProps) {
  const headingId = useId();
  const inputId = useId();
  const feedbackId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<FormStatus>("idle");
  const [feedback, setFeedback] = useState("");

  const showFeedback = (nextStatus: FormStatus, message: string) => {
    setStatus(nextStatus);
    setFeedback(message);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const trimmedEmail = email.trim();

    if (!EMAIL_PATTERN.test(trimmedEmail)) {
      showFeedback("error", "Ingresa un correo electrónico válido.");
      inputRef.current?.focus();
      return;
    }

    setStatus("submitting");
    setFeedback("");

    try {
      if (onSubmit) {
        await onSubmit(trimmedEmail);
      }

      setEmail("");
      showFeedback(
        "success",
        "¡Gracias! Pronto me pondré en contacto contigo.",
      );
    } catch {
      showFeedback(
        "error",
        "No pudimos procesar tu correo. Inténtalo de nuevo.",
      );
      requestAnimationFrame(() => inputRef.current?.focus());
    }
  };

  const isInvalid = status === "error";
  const isSubmitting = status === "submitting";

  return (
    <section
      aria-labelledby={headingId}
      className="w-full min-w-0 rounded-2xl border border-[#302F2C]/15 bg-white/40 p-5 text-start text-[#302F2C] sm:p-8 dark:border-[#EFEDE3]/20 dark:bg-white/[0.04] dark:text-[#F1EFE5]"
    >
      <h2
        id={headingId}
        className="text-pretty text-[28px] font-bold leading-tight tracking-tight sm:text-[30px]"
      >
        {title}
      </h2>
      <p className="mt-3 max-w-xl text-base leading-relaxed text-[#55534c] dark:text-[#c7c7c7]">
        {description}
      </p>

      <form
        noValidate
        onSubmit={handleSubmit}
        className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-start"
      >
        <div className="flex min-w-0 flex-1 flex-col gap-2">
          <label
            htmlFor={inputId}
            className="text-sm font-semibold text-[#302F2C] dark:text-[#F1EFE5]"
          >
            Correo electrónico
          </label>
          <input
            ref={inputRef}
            id={inputId}
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            required
            placeholder={placeholder}
            value={email}
            disabled={isSubmitting}
            aria-invalid={isInvalid || undefined}
            aria-describedby={feedback ? feedbackId : undefined}
            onChange={(event) => {
              setEmail(event.target.value);
              if (status === "error" || status === "success") {
                setStatus("idle");
                setFeedback("");
              }
            }}
            className="h-12 w-full min-w-0 rounded-xl border border-[#302F2C]/25 bg-[#F7F5EE] px-4 text-base text-[#302F2C] placeholder:text-[#777365] focus-visible:border-[#777365] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#777365] disabled:cursor-not-allowed disabled:opacity-60 aria-invalid:border-[#9A3B2E] dark:border-[#EFEDE3]/25 dark:bg-[#2B2A27] dark:text-[#F1EFE5] dark:placeholder:text-[#B5B5B5] dark:focus-visible:outline-[#c7c7c7] dark:aria-invalid:border-[#F0B4AA]"
          />
          {feedback && (
            <p
              id={feedbackId}
              role={isInvalid ? "alert" : "status"}
              aria-live="polite"
              className={
                isInvalid
                  ? "text-sm leading-relaxed text-[#9A3B2E] dark:text-[#F0B4AA]"
                  : "text-sm leading-relaxed text-[#55534c] dark:text-[#c7c7c7]"
              }
            >
              {feedback}
            </p>
          )}
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="h-12 shrink-0 cursor-pointer rounded-xl bg-[#302F2C] px-6 text-sm font-semibold text-[#EFEDE3] transition-colors hover:bg-[#777365] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#777365] disabled:cursor-not-allowed disabled:opacity-60 motion-reduce:transition-none sm:mt-7 dark:bg-[#EFEDE3] dark:text-[#302F2C] dark:hover:bg-[#c7c7c7] dark:focus-visible:outline-[#c7c7c7]"
        >
          {isSubmitting ? "Enviando…" : buttonLabel}
        </button>
      </form>
    </section>
  );
}
