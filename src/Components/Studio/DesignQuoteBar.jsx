import { useCallback, useEffect, useRef, useState } from "react"
import { FiCheck, FiX, FiAlertCircle } from "react-icons/fi"

const DesignQuoteBar = ({
  activeTab,
  badges,
  quoteDetails,
  onSaveDesign,
  saveMessage,
  // NEW: the configuration object that matches your Mongoose schema
  // ({ elevator: {...}, cabinFinishes: {...} })
  configuration,
  // NEW: your backend endpoint
  apiUrl = "/api/elevator-configurations",
}) => {
  const [isQuoteOpen, setIsQuoteOpen] = useState(false)
  // "quote" = opened via Request quote, "download" = opened via Download PDF
  const [intent, setIntent] = useState("quote")
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [phone, setPhone] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState("")
  const [toast, setToast] = useState(null)
  const nameInputRef = useRef(null)

  const closeQuote = useCallback(() => {
    if (isSubmitting) return
    setIsQuoteOpen(false)
    setError("")
  }, [isSubmitting])

  const openQuote = (nextIntent) => {
    setIntent(nextIntent)
    setError("")
    setIsQuoteOpen(true)
  }

  // Auto-dismiss toast
  useEffect(() => {
    if (!toast) return undefined
    const timer = setTimeout(() => setToast(null), 4000)
    return () => clearTimeout(timer)
  }, [toast])

  useEffect(() => {
    if (!isQuoteOpen) return undefined

    const previousFocus = document.activeElement
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    nameInputRef.current?.focus()

    const handleKeyDown = (event) => {
      if (event.key === "Escape") closeQuote()
    }

    document.addEventListener("keydown", handleKeyDown)

    return () => {
      document.removeEventListener("keydown", handleKeyDown)
      document.body.style.overflow = previousOverflow
      previousFocus?.focus?.()
    }
  }, [closeQuote, isQuoteOpen])

  const handleDialogKeyDown = (event) => {
    if (event.key !== "Tab") return

    const focusableElements = Array.from(
      event.currentTarget.querySelectorAll(
        "button:not([disabled]), input:not([disabled]), textarea:not([disabled])"
      )
    )
    const firstElement = focusableElements[0]
    const lastElement = focusableElements[focusableElements.length - 1]

    if (event.shiftKey && document.activeElement === firstElement) {
      event.preventDefault()
      lastElement?.focus()
    } else if (!event.shiftKey && document.activeElement === lastElement) {
      event.preventDefault()
      firstElement?.focus()
    }
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (isSubmitting) return

    setError("")
    setIsSubmitting(true)

    const payload = {
      name: name.trim(),
      email: email.trim().toLowerCase(),
      phoneNumber: phone.trim(),
      ...configuration, // elevator + cabinFinishes
    }

    try {
      const response = await fetch(apiUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      })

      const data = await response.json().catch(() => ({}))

      if (!response.ok) {
        // Handles unique email / phone errors (409 or Mongo 11000)
        throw new Error(
          data.message ||
            (response.status === 409
              ? "This email or phone number has already been used."
              : "Something went wrong. Please try again.")
        )
      }

      // Success: close popup, show toast, reset form
      setIsQuoteOpen(false)
      setName("")
      setEmail("")
      setPhone("")
      setToast({
        type: "success",
        message:
          intent === "download"
            ? "Quote request sent! Your PDF is downloading."
            : "Quote request sent! We will contact you soon.",
      })

      // Download PDF only AFTER successful submit
      if (intent === "download") {
        try {
          await onSaveDesign?.()
        } catch (pdfError) {
          setToast({
            type: "error",
            message: "Quote sent, but the PDF could not be downloaded.",
          })
        }
      }
    } catch (submitError) {
      setError(submitError.message || "Failed to send. Please try again.")
    } finally {
      setIsSubmitting(false)
    }
  }

  const inputClass =
    "min-h-11 w-full rounded-xl border border-[#E9A60F66] bg-[#0D0B09]/80 px-4 font-inter text-sm text-white outline-none placeholder:text-[#A79F90] focus:border-[#E9A60F] focus:ring-1 focus:ring-[#E9A60F]"

  return (
    <>
      <section
        aria-label="Current elevator design"
        className="sticky bottom-0 z-30 mt-8 border-y border-[#E9A60F66] bg-[#0D0B09]/95 px-4 py-3 shadow-[0_-12px_35px_rgba(0,0,0,0.3)] backdrop-blur-md sm:px-8 lg:px-12"
      >
        <div className="mx-auto flex max-w-7xl flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex min-w-0 items-center gap-4">
            <p className="shrink-0 font-bebas text-xl text-[#E9A60F] sm:text-2xl">
              My design
            </p>

            <div className="scrollbar-hide flex min-w-0 flex-1 items-center gap-2 overflow-x-auto">
              {badges.map(({ label, value }) => (
                <span
                  key={label}
                  className="shrink-0 rounded-full border border-[#E9A60F66] bg-black/30 px-3 py-1.5 font-inter text-xs text-[#D8D2C6]"
                >
                  <span className="mr-1 text-[#E9A60F]">{label}</span>
                  {value}
                </span>
              ))}
            </div>
          </div>

          <div className="flex shrink-0 items-center justify-end gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => openQuote("download")}
              className="min-h-10 rounded-full border border-white/70 px-4 font-inter text-sm font-semibold text-white transition-colors hover:border-[#E9A60F] hover:text-[#E9A60F] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E9A60F]"
            >
              Download PDF
            </button>
            <button
              type="button"
              onClick={() => openQuote("quote")}
              className="min-h-10 rounded-full bg-[#E9A60F] px-5 font-inter text-sm font-bold text-[#141210] transition-colors hover:bg-[#FFF2C2] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E9A60F]"
            >
              Request quote
            </button>
          </div>
        </div>
        {saveMessage && (
          <p
            role="status"
            className="mx-auto mt-2 max-w-7xl text-right font-inter text-xs text-[#D8D2C6]"
          >
            {saveMessage}
          </p>
        )}
      </section>

      {/* Toast */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className={`fixed right-4 top-4 z-[60] flex max-w-sm items-start gap-3 rounded-xl border px-4 py-3 font-inter text-sm shadow-[0_12px_40px_rgba(0,0,0,0.5)] ${
            toast.type === "success"
              ? "border-[#E9A60F] bg-[#1A1612] text-white"
              : "border-red-500 bg-[#1A1212] text-red-200"
          }`}
        >
          {toast.type === "success" ? (
            <FiCheck aria-hidden="true" className="mt-0.5 shrink-0 text-[#E9A60F]" size={18} />
          ) : (
            <FiAlertCircle aria-hidden="true" className="mt-0.5 shrink-0" size={18} />
          )}
          <span className="flex-1">{toast.message}</span>
          <button
            type="button"
            onClick={() => setToast(null)}
            aria-label="Dismiss notification"
            className="text-[#D8D2C6] hover:text-white"
          >
            <FiX aria-hidden="true" size={16} />
          </button>
        </div>
      )}

      {isQuoteOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) closeQuote()
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="quote-dialog-title"
            onKeyDown={handleDialogKeyDown}
            className="max-h-[90vh] w-full max-w-[470px] scrollbar-hide overflow-y-auto rounded-[22px] border border-[#E9A60F] bg-[linear-gradient(150deg,#28221B_0%,#11100E_100%)] p-5 shadow-[0_24px_80px_rgba(0,0,0,0.6)] sm:p-7"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p
                  id="quote-dialog-title"
                  className="font-bebas text-3xl leading-none text-white sm:text-4xl"
                >
                  Request <span className="text-[#E9A60F]">quote</span>
                </p>
                <p className="mt-3 font-inter text-sm leading-6 text-[#D8D2C6]">
                  {intent === "download"
                    ? "Enter your details to receive your PDF. It will download once your request is sent."
                    : `Your ${
                        activeTab === "studio" ? "design" : "configuration"
                      } details will be included with your enquiry.`}
                </p>
              </div>
              <button
                type="button"
                onClick={closeQuote}
                aria-label="Close quote request"
                className="rounded-full p-2 text-[#D8D2C6] transition-colors hover:bg-white/10 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E9A60F]"
              >
                <FiX aria-hidden="true" size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="mt-5 flex flex-col gap-3">
              <label className="sr-only" htmlFor="quote-name">
                Your name
              </label>
              <input
                ref={nameInputRef}
                id="quote-name"
                name="name"
                type="text"
                autoComplete="name"
                required
                maxLength={100}
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="Your name"
                className={inputClass}
              />

              <label className="sr-only" htmlFor="quote-email">
                Email address
              </label>
              <input
                id="quote-email"
                name="email"
                type="email"
                autoComplete="email"
                required
                maxLength={150}
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="Email address"
                className={inputClass}
              />

              <label className="sr-only" htmlFor="quote-phone">
                Phone number
              </label>
              <input
                id="quote-phone"
                name="phone"
                type="tel"
                autoComplete="tel"
                required
                maxLength={20}
                value={phone}
                onChange={(event) => setPhone(event.target.value)}
                placeholder="Phone number"
                className={inputClass}
              />

              <label
                htmlFor="quote-details"
                className="mt-1 font-inter text-xs font-semibold uppercase tracking-wide text-[#E9A60F]"
              >
                {activeTab === "studio"
                  ? "Your design selections"
                  : "Your configurator selections"}
              </label>
              <textarea
                id="quote-details"
                readOnly
                value={quoteDetails.join("\n")}
                rows={9}
                className="w-full scrollbar-hide resize-y rounded-xl border border-[#E9A60F66] bg-[#0D0B09]/80 px-4 py-3 font-inter text-xs leading-6 text-[#D8D2C6] outline-none focus:border-[#E9A60F]"
              />

              {error && (
                <p
                  role="alert"
                  className="flex items-center gap-2 font-inter text-xs text-red-300"
                >
                  <FiAlertCircle aria-hidden="true" />
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="mt-2 inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#E9A60F] px-5 font-inter text-sm font-bold text-[#141210] transition-colors hover:bg-[#FFF2C2] disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E9A60F]"
              >
                <FiCheck aria-hidden="true" />
                {isSubmitting
                  ? "Sending..."
                  : intent === "download"
                  ? "Send & download PDF"
                  : "Send my design"}
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  )
}

export default DesignQuoteBar