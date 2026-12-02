import { act, fireEvent, render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { afterEach, describe, expect, it, vi } from "vitest"

import { SubscribeForm } from "./subscribe-form"

const EMAIL_REQUIRED = "Ingresá tu correo electrónico."
const EMAIL_FORMAT = "Revisá el formato del correo, por ejemplo nombre@correo.com."
const CONSENT_REQUIRED = "Aceptá recibir correos para suscribirte."
const SUCCESS = "¡Listo! Ya estás suscrito a las novedades de Costa Rica."

const emailField = () => screen.getByLabelText("Correo electrónico")
const submit = () => screen.getByRole("button", { name: /Suscribite|Enviando/ })

describe("subscribe form validation", () => {
  it("shows both errors on an empty submit and flags the fields", async () => {
    render(<SubscribeForm />)
    const user = userEvent.setup()
    await user.click(submit())

    expect(screen.getByText(EMAIL_REQUIRED)).toBeInTheDocument()
    expect(screen.getByText(CONSENT_REQUIRED)).toBeInTheDocument()
    expect(emailField()).toHaveAttribute("aria-invalid", "true")
    const messageId = emailField().getAttribute("aria-describedby")
    expect(messageId).toBeTruthy()
    expect(document.getElementById(messageId!)).toHaveTextContent(EMAIL_REQUIRED)
    expect(emailField()).toHaveClass("is-error")
    expect(screen.getByRole("checkbox", { name: /Acepto/ })).toHaveAttribute(
      "aria-invalid",
      "true",
    )
    expect(emailField()).toHaveFocus()
  })

  it("rejects a malformed email", async () => {
    render(<SubscribeForm />)
    const user = userEvent.setup()
    await user.type(emailField(), "abc")
    await user.click(screen.getByRole("checkbox", { name: /Acepto/ }))
    await user.click(submit())
    expect(screen.getByText(EMAIL_FORMAT)).toBeInTheDocument()
    expect(screen.queryByText(CONSENT_REQUIRED)).not.toBeInTheDocument()
  })

  it("focuses the consent checkbox when only consent is missing", async () => {
    render(<SubscribeForm />)
    const user = userEvent.setup()
    await user.type(emailField(), "a@b.co")
    await user.click(submit())
    expect(screen.getByText(CONSENT_REQUIRED)).toBeInTheDocument()
    expect(screen.getByRole("checkbox", { name: /Acepto/ })).toHaveFocus()
  })
})

describe("subscribe form success", () => {
  afterEach(() => {
    vi.useRealTimers()
  })

  it("disables the button while sending, then confirms and resets", async () => {
    render(<SubscribeForm />)
    const user = userEvent.setup({ delay: null })
    await user.type(emailField(), "nombre@correo.com")
    await user.click(screen.getByRole("checkbox", { name: /Acepto/ }))

    // Fake timers only around the simulated request.
    vi.useFakeTimers()
    // user-event awaits real timers internally, so use a synchronous event here.
    fireEvent.click(submit())

    expect(submit()).toBeDisabled()
    expect(screen.queryByText(SUCCESS)).not.toBeInTheDocument()

    await act(async () => {
      await vi.advanceTimersByTimeAsync(700)
    })

    const status = screen.getByRole("status")
    expect(status).toHaveTextContent(SUCCESS)
    expect(emailField()).toHaveValue("")
    expect(screen.getByRole("checkbox", { name: /Acepto/ })).not.toBeChecked()
    expect(screen.getByRole("button", { name: "Suscribite" })).toBeEnabled()
  })
})
