"use client";

import { FormEvent, useState } from "react";

export default function RSVPPage() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    // We'll connect this to the backend later.
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <main className="min-h-screen bg-ivory px-6 py-24">
        <section className="mx-auto flex max-w-2xl flex-col items-center text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-sage-dark">
            Thank you
          </p>

          <h1 className="mt-4 font-serif text-5xl text-forest md:text-6xl">
            We&apos;ll see you there
          </h1>

          <div className="my-8 h-px w-20 bg-sage" />

          <p className="max-w-lg leading-8 text-charcoal/75">
            Thank you for letting us know you&apos;ll be celebrating with us.
            We&apos;re looking forward to sharing our special day with you.
          </p>

          <a
            href="/"
            className="mt-10 border border-forest px-8 py-3 text-sm uppercase tracking-[0.2em] text-forest transition-colors hover:bg-forest hover:text-ivory"
          >
            Return Home
          </a>
        </section>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-ivory px-6 py-16 md:py-24">
      <section className="mx-auto max-w-2xl">
        {/* Page heading */}
        <div className="mb-12 text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-sage-dark">
            We&apos;d love to have you
          </p>

          <h1 className="mt-4 font-serif text-5xl text-forest md:text-6xl">
            RSVP
          </h1>

          <div className="mx-auto my-6 h-px w-20 bg-sage" />

          <p className="mx-auto max-w-lg leading-8 text-charcoal/75">
            Please let us know whether you&apos;ll be joining us to celebrate
            our wedding.
          </p>
        </div>

        {/* RSVP form */}
        <form
          onSubmit={handleSubmit}
          className="border border-sage-light bg-white/40 p-8 md:p-12"
        >
          {/* Name */}
          <div>
            <label
              htmlFor="name"
              className="mb-2 block text-sm uppercase tracking-[0.15em] text-forest"
            >
              Your Name
            </label>

            <input
              id="name"
              name="name"
              type="text"
              required
              placeholder="Full name"
              className="w-full border-b border-sage bg-transparent px-1 py-3 text-charcoal outline-none transition-colors placeholder:text-charcoal/40 focus:border-forest"
            />
          </div>

          {/* Email */}
          <div className="mt-8">
            <label
              htmlFor="email"
              className="mb-2 block text-sm uppercase tracking-[0.15em] text-forest"
            >
              Email Address
            </label>

            <input
              id="email"
              name="email"
              type="email"
              required
              placeholder="you@example.com"
              className="w-full border-b border-sage bg-transparent px-1 py-3 text-charcoal outline-none transition-colors placeholder:text-charcoal/40 focus:border-forest"
            />
          </div>

          {/* Attendance */}
          <fieldset className="mt-10">
            <legend className="mb-4 text-sm uppercase tracking-[0.15em] text-forest">
              Will you be joining us?
            </legend>

            <div className="grid gap-3 sm:grid-cols-2">
              <label className="flex cursor-pointer items-center gap-3 border border-sage-light p-4 transition-colors hover:border-sage">
                <input
                  type="radio"
                  name="attendance"
                  value="yes"
                  required
                  className="accent-sage"
                />

                <span className="text-charcoal">
                  Yes
                </span>
              </label>

              <label className="flex cursor-pointer items-center gap-3 border border-sage-light p-4 transition-colors hover:border-sage">
                <input
                  type="radio"
                  name="attendance"
                  value="no"
                  required
                  className="accent-sage"
                />

                <span className="text-charcoal">
                  No
                </span>
              </label>
            </div>
          </fieldset>

          {/* Dietary requirements */}
          <div className="mt-10">
            <label
              htmlFor="dietary"
              className="mb-2 block text-sm uppercase tracking-[0.15em] text-forest"
            >
              Dietary Requirements
            </label>

            <textarea
              id="dietary"
              name="dietary"
              rows={3}
              placeholder="Please let us know about any dietary requirements or allergies."
              className="w-full resize-none border border-sage-light bg-transparent p-3 text-charcoal outline-none transition-colors placeholder:text-charcoal/40 focus:border-forest"
            />
          </div>

          {/* Song request */}
          <div className="mt-8">
            <label
              htmlFor="song"
              className="mb-2 block text-sm uppercase tracking-[0.15em] text-forest"
            >
              Song Request
            </label>

            <input
              id="song"
              name="song"
              type="text"
              placeholder="What song would get you on the dance floor?"
              className="w-full border-b border-sage bg-transparent px-1 py-3 text-charcoal outline-none transition-colors placeholder:text-charcoal/40 focus:border-forest"
            />
          </div>

          {/* Message */}
          <div className="mt-8">
            <label
              htmlFor="message"
              className="mb-2 block text-sm uppercase tracking-[0.15em] text-forest"
            >
              Message for the Couple
            </label>

            <textarea
              id="message"
              name="message"
              rows={4}
              placeholder="Leave us a little note..."
              className="w-full resize-none border border-sage-light bg-transparent p-3 text-charcoal outline-none transition-colors placeholder:text-charcoal/40 focus:border-forest"
            />
          </div>

          {/* Submit */}
          <div className="mt-10 text-center">
            <button
              type="submit"
              className="bg-forest px-10 py-4 text-sm uppercase tracking-[0.2em] text-ivory transition-colors hover:bg-sage-dark"
            >
              Submit RSVP
            </button>
          </div>
        </form>

        <p className="mt-6 text-center text-xs leading-6 text-charcoal/50">
          Please RSVP by the date indicated on your invitation.
        </p>
      </section>
    </main>
  );
}