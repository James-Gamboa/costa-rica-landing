"use client"

import { useEffect, useRef, useState, type FormEvent } from "react"

import { AlertIcon, ArrowIcon } from "@/components/atoms/icons"
import { CtaButton } from "@/components/atoms/cta-button"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { cn } from "@/lib/utils"

const MESSAGES = {
  emailRequired: "Ingresá tu correo electrónico.",
  emailFormat: "Revisá el formato del correo, por ejemplo nombre@correo.com.",
  consentRequired: "Aceptá recibir correos para suscribirte.",
  success: "¡Listo! Ya estás suscrito a las novedades de Costa Rica.",
} as const

/** Simulated request time. There is no backend yet (TBD), so nothing leaves the browser. */
const SIMULATED_DELAY_MS = 600

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

type Errors = { email?: string; consent?: string }
type Status = "idle" | "submitting" | "success"

function validate(email: string, consent: boolean): Errors {
  const errors: Errors = {}
  const value = email.trim()
  if (!value) errors.email = MESSAGES.emailRequired
  else if (!EMAIL_PATTERN.test(value)) errors.email = MESSAGES.emailFormat
  if (!consent) errors.consent = MESSAGES.consentRequired
  return errors
}

function FieldError({ id, children }: { id: string; children: string }) {
  return (
    <p className="field__error" id={id}>
      <AlertIcon />
      <span>{children}</span>
    </p>
  )
}

/** Newsletter form: client validation on submit, simulated send, success message. */
export function SubscribeForm({ className }: { className?: string }) {
  const [email, setEmail] = useState("")
  const [consent, setConsent] = useState(false)
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<Status>("idle")
  const emailRef = useRef<HTMLInputElement>(null)
  const consentRef = useRef<HTMLButtonElement>(null)
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)

  useEffect(() => () => clearTimeout(timer.current), [])

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (status === "submitting") return

    const found = validate(email, consent)
    setErrors(found)
    if (found.email || found.consent) {
      setStatus("idle")
      ;(found.email ? emailRef.current : consentRef.current)?.focus()
      return
    }

    setStatus("submitting")
    timer.current = setTimeout(() => {
      setStatus("success")
      setEmail("")
      setConsent(false)
    }, SIMULATED_DELAY_MS)
  }

  const submitting = status === "submitting"

  return (
    <form className={className} onSubmit={handleSubmit} noValidate>
      <div className="field">
        <Label className="field__label" htmlFor="email">
          Correo electrónico
        </Label>
        <Input
          ref={emailRef}
          className={cn("field__input", errors.email && "is-error")}
          id="email"
          type="email"
          autoComplete="email"
          placeholder="tu@correo.com"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          aria-invalid={errors.email ? true : undefined}
          aria-describedby={errors.email ? "email-error" : undefined}
        />
        {errors.email && <FieldError id="email-error">{errors.email}</FieldError>}
      </div>
      <div className="field">
        <div className="flex items-start gap-(--space-2)">
          <Checkbox
            ref={consentRef}
            id="consent"
            checked={consent}
            onCheckedChange={(value) => setConsent(value === true)}
            aria-invalid={errors.consent ? true : undefined}
            aria-describedby={errors.consent ? "consent-error" : undefined}
          />
          <Label className="check" htmlFor="consent">
            Acepto recibir correos de Costa Rica. Puedo darme de baja cuando quiera.
          </Label>
        </div>
        {errors.consent && (
          <FieldError id="consent-error">{errors.consent}</FieldError>
        )}
      </div>
      <CtaButton
        variant="secondary"
        type="submit"
        icon={<ArrowIcon />}
        disabled={submitting}
        aria-busy={submitting}
      >
        {submitting ? "Enviando…" : "Suscribite"}
      </CtaButton>
      <div role="status">
        {status === "success" && <p className="form-success">{MESSAGES.success}</p>}
      </div>
    </form>
  )
}
