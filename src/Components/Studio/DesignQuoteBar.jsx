import { useCallback, useEffect, useRef, useState } from "react"
import { FiCheck, FiX } from "react-icons/fi"

const DesignQuoteBar = ({
  activeTab,
  badges,
  quoteDetails,
  onSaveDesign,
  saveMessage,
}) => {
  const [isQuoteOpen, setIsQuoteOpen] = useState(false)
  const [name, setName] = useState("")
  const [phone, setPhone] = useState("")
  const nameInputRef = useRef(null)

  const closeQuote = useCallback(() => setIsQuoteOpen(false), [])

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
        'button:not([disabled]), input:not([disabled]), textarea:not([disabled])'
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

  const handleSubmit = (event) => {
    event.preventDefault()

    const requestType =
      activeTab === "studio" ? "Design Studio" : "Elevator Configurator"
    const subject = `${requestType} quote request from ${name.trim()}`
    const body = [
      `Name: ${name.trim()}`,
      `Phone: ${phone.trim()}`,
      "",
      ...quoteDetails,
    ].join("\n")

    window.location.href = `mailto:info@nvanzelevators.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    closeQuote()
  }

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
              onClick={onSaveDesign}
              className="min-h-10 rounded-full border border-white/70 px-4 font-inter text-sm font-semibold text-white transition-colors hover:border-[#E9A60F] hover:text-[#E9A60F] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E9A60F]"
            >
              Download PDF
            </button>
            <button
              type="button"
              onClick={() => setIsQuoteOpen(true)}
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
            className="max-h-[90vh] w-full max-w-[470px] overflow-y-auto rounded-[22px] border border-[#E9A60F] bg-[linear-gradient(150deg,#28221B_0%,#11100E_100%)] p-5 shadow-[0_24px_80px_rgba(0,0,0,0.6)] sm:p-7"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-bebas text-3xl leading-none text-white sm:text-4xl">
                  Request <span className="text-[#E9A60F]">quote</span>
                </p>
                <p className="mt-3 font-inter text-sm leading-6 text-[#D8D2C6]">
                  Your {activeTab === "studio" ? "design" : "configuration"}{" "}
                  details will be included with your enquiry.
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
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="Your name"
                className="min-h-11 w-full rounded-xl border border-[#E9A60F66] bg-[#0D0B09]/80 px-4 font-inter text-sm text-white outline-none placeholder:text-[#A79F90] focus:border-[#E9A60F] focus:ring-1 focus:ring-[#E9A60F]"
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
                value={phone}
                onChange={(event) => setPhone(event.target.value)}
                placeholder="Phone number"
                className="min-h-11 w-full rounded-xl border border-[#E9A60F66] bg-[#0D0B09]/80 px-4 font-inter text-sm text-white outline-none placeholder:text-[#A79F90] focus:border-[#E9A60F] focus:ring-1 focus:ring-[#E9A60F]"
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
                className="w-full resize-y rounded-xl border border-[#E9A60F66] bg-[#0D0B09]/80 px-4 py-3 font-inter text-xs leading-6 text-[#D8D2C6] outline-none focus:border-[#E9A60F]"
              />

              <button
                type="submit"
                className="mt-2 inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#E9A60F] px-5 font-inter text-sm font-bold text-[#141210] transition-colors hover:bg-[#FFF2C2] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E9A60F]"
              >
                <FiCheck aria-hidden="true" />
                Send my design
              </button>

              {/* <p className="text-center font-inter text-xs leading-5 text-[#A79F90]">
                This opens your email app with the selected details ready to
                send to NVANZ.
              </p> */}
            </form>
          </div>
        </div>
      )}
    </>
  )
}

export default DesignQuoteBar
