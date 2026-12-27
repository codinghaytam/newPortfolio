"use client"

import { useEffect, useRef, useState, useTransition } from "react"
import { ArrowRight } from "lucide-react"
import { send } from "@/app/components/send"
import { PROFILE } from "@/app/content"

type Outcome = { ok: boolean; text: string }

export default function ContactForm() {
  const [pending, startTransition] = useTransition()
  const [outcome, setOutcome] = useState<Outcome | null>(null)
  const status = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (outcome) status.current?.scrollIntoView({ block: "nearest" })
  }, [outcome])

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setOutcome(null)
    const form = e.currentTarget
    const data = new FormData(form)
    startTransition(async () => {
      try {
        const result = await send(data)
        if (result.ok) {
          form.reset()
          setOutcome({ ok: true, text: "Message sent. Thanks for reaching out!" })
        } else {
          setOutcome({ ok: false, text: result.error })
        }
      } catch (err) {
        console.error(err)
        setOutcome({ ok: false, text: "Failed to send. Please try again or email me directly." })
      }
    })
  }

  return (
    <form className="grid gap-5" onSubmit={onSubmit}>
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="grid gap-2">
          <label htmlFor="name" className="font-semibold">
            Name
          </label>
          <input id="name" name="name" required autoComplete="name" className="field" />
        </div>
        <div className="grid gap-2">
          <label htmlFor="email" className="font-semibold">
            Email
          </label>
          <input id="email" name="email" type="email" required autoComplete="email" className="field" />
        </div>
      </div>
      <div className="grid gap-2">
        <label htmlFor="message" className="font-semibold">
          Message
        </label>
        <textarea id="message" name="message" required rows={6} className="field resize-y" />
      </div>
      <button type="submit" disabled={pending} className="btn btn-ink w-full disabled:opacity-70 sm:w-auto sm:justify-self-start">
        {pending ? "Sending…" : "Send message"}
        <ArrowRight aria-hidden className="h-4 w-4" />
      </button>
      <div ref={status} role="status">
        {outcome && (
          <p className={`rounded-xl px-4 py-3 ${outcome.ok ? "bg-pale" : "bg-[#fdebc4]"}`}>
            {outcome.text}
            {!outcome.ok && (
              <>
                {" "}
                You can write to{" "}
                <a href={`mailto:${PROFILE.email}`} className="break-words font-semibold underline underline-offset-2">
                  {PROFILE.email}
                </a>
                .
              </>
            )}
          </p>
        )}
      </div>
    </form>
  )
}
