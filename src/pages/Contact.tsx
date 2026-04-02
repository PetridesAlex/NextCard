import { useState } from 'react'
import { Button } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'
import { Input, Label, Textarea } from '@/components/ui/Input'

export function Contact() {
  const [sent, setSent] = useState(false)

  return (
    <div className="bg-bg py-16 sm:py-24">
      <Container narrow>
        <p className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-accent">
          Contact
        </p>
        <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight text-ink">
          We are here to help
        </h1>
        <p className="mt-4 font-sans leading-relaxed text-muted">
          Bulk orders, file prep, timelines — send a note and we will respond within one
          business day.
        </p>

        {sent ? (
          <p className="mt-10 rounded-2xl border border-border bg-surface p-6 font-sans text-ink">
            Thanks — this demo form does not send email yet. Connect your API or form
            handler here.
          </p>
        ) : (
          <form
            className="mt-10 grid gap-6"
            onSubmit={(e) => {
              e.preventDefault()
              setSent(true)
            }}
          >
            <div>
              <Label htmlFor="cname">Name</Label>
              <Input id="cname" name="name" required autoComplete="name" />
            </div>
            <div>
              <Label htmlFor="cemail">Email</Label>
              <Input
                id="cemail"
                name="email"
                type="email"
                required
                autoComplete="email"
              />
            </div>
            <div>
              <Label htmlFor="cmsg">Message</Label>
              <Textarea id="cmsg" name="message" required rows={5} />
            </div>
            <Button type="submit" variant="accent" className="w-fit">
              Send message
            </Button>
          </form>
        )}
      </Container>
    </div>
  )
}
