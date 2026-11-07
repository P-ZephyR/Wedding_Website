"use client";

import Link from "next/link";
import { FormEvent, useRef, useState } from "react";

type PersonForm = {
  key: number;
};

const INPUT_CLASS =
  "w-full border-b border-sage bg-transparent px-1 py-3 text-charcoal outline-none transition-colors placeholder:text-charcoal/40 focus:border-forest";

const TEXTAREA_CLASS =
  "w-full resize-none border border-sage-light bg-transparent p-3 text-charcoal outline-none transition-colors placeholder:text-charcoal/40 focus:border-forest";

function RequiredMark() {
  return (
    <span aria-hidden="true" className="ml-1 text-terracotta">
      *
    </span>
  );
}

export default function RSVPPage() {
  const nextKey = useRef(1);
  const [people, setPeople] = useState<PersonForm[]>([{ key: 0 }]);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  function addPerson() {
    const key = nextKey.current++;

    setPeople((current) => [...current, { key }]);
  }

  function removePerson(key: number) {
    setPeople((current) =>
      current.length > 1
        ? current.filter((person) => person.key !== key)
        : current,
    );
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (submitting) return;

    const formData = new FormData(event.currentTarget);
    const responses = people.map((person) => ({
      firstName: String(formData.get(`${person.key}.firstName`) ?? ""),
      lastName: String(formData.get(`${person.key}.lastName`) ?? ""),
      email: String(formData.get(`${person.key}.email`) ?? ""),
      attending: String(formData.get(`${person.key}.attendance`) ?? ""),
      dietary: String(formData.get(`${person.key}.dietary`) ?? ""),
      song: String(formData.get(`${person.key}.song`) ?? ""),
      message: String(formData.get(`${person.key}.message`) ?? ""),
    }));

    setSubmitting(true);
    setError(null);

    try {
      const response = await fetch("/api/rsvp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ responses }),
      });
      const data = (await response.json().catch(() => null)) as {
        error?: string;
      } | null;

      if (!response.ok) {
        setError(
          data?.error ?? "We couldn't save your RSVP. Please try again.",
        );
        return;
      }

      setSubmitted(true);
    } catch {
      setError(
        "We couldn't save your RSVP. Check your connection and try again.",
      );
    } finally {
      setSubmitting(false);
    }
  }

  if (submitted) {
    return (
      <main className="min-h-screen bg-ivory px-6 py-24">
        <section className="mx-auto flex max-w-2xl flex-col items-center text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-sage-dark">
            Thank you
          </p>

          <h1 className="mt-4 font-serif text-5xl text-forest md:text-6xl">
            Thank you for your RSVP
          </h1>

          <div className="my-8 h-px w-20 bg-sage" />

          <p className="max-w-lg leading-8 text-charcoal/75">
            We&apos;ve received your response. If you&apos;re joining us,
            we can&apos;t wait to celebrate together — and if you can&apos;t
            make it, you&apos;ll be missed.
          </p>

          <Link
            href="/"
            className="mt-10 border border-forest px-8 py-3 text-sm uppercase tracking-[0.2em] text-forest transition-colors hover:bg-forest hover:text-ivory"
          >
            Return Home
          </Link>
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

        {/* RSVP forms — one per person */}
        <form onSubmit={handleSubmit}>
          <p className="mb-6 text-center text-xs uppercase tracking-[0.15em] text-charcoal/50">
            Fields marked with <span className="text-terracotta">*</span> are
            required.
          </p>

          <div className="space-y-8">
            {people.map((person, index) => (
              <section
                key={person.key}
                aria-labelledby={`guest-${person.key}-heading`}
                className="border border-sage-light bg-white/40 p-6 sm:p-8 md:p-12"
              >
                <div className="mb-8 flex items-start justify-between gap-4 border-b border-sage-light pb-5">
                  <div>
                    <p className="text-xs uppercase tracking-[0.2em] text-sage-dark">
                      {index === 0 ? "Your RSVP" : `Guest ${index + 1}`}
                    </p>

                    <h2
                      id={`guest-${person.key}-heading`}
                      className="mt-1 font-serif text-2xl text-forest"
                    >
                      {index === 0 ? "Your details" : "Additional guest"}
                    </h2>
                  </div>

                  {index > 0 ? (
                    <button
                      type="button"
                      onClick={() => removePerson(person.key)}
                      disabled={submitting}
                      className="mt-1 flex min-h-11 items-center justify-center border border-sage-light px-4 text-xs uppercase tracking-[0.15em] text-charcoal/60 transition-colors hover:border-terracotta hover:text-terracotta disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      Remove
                    </button>
                  ) : null}
                </div>

                {/* Names */}
                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor={`guest-${person.key}-firstName`}
                      className="mb-2 block text-sm uppercase tracking-[0.15em] text-forest"
                    >
                      First Name
                      <RequiredMark />
                    </label>

                    <input
                      id={`guest-${person.key}-firstName`}
                      name={`${person.key}.firstName`}
                      type="text"
                      required
                      maxLength={100}
                      autoComplete={index === 0 ? "given-name" : "off"}
                      placeholder="First name"
                      className={INPUT_CLASS}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor={`guest-${person.key}-lastName`}
                      className="mb-2 block text-sm uppercase tracking-[0.15em] text-forest"
                    >
                      Last Name
                      <RequiredMark />
                    </label>

                    <input
                      id={`guest-${person.key}-lastName`}
                      name={`${person.key}.lastName`}
                      type="text"
                      required
                      maxLength={100}
                      autoComplete={index === 0 ? "family-name" : "off"}
                      placeholder="Last name"
                      className={INPUT_CLASS}
                    />
                  </div>
                </div>

                {/* Email */}
                <div className="mt-8">
                  <label
                    htmlFor={`guest-${person.key}-email`}
                    className="mb-2 block text-sm uppercase tracking-[0.15em] text-forest"
                  >
                    Email Address{" "}
                    <span className="text-charcoal/40">(optional)</span>
                  </label>

                  <input
                    id={`guest-${person.key}-email`}
                    name={`${person.key}.email`}
                    type="email"
                    maxLength={254}
                    autoComplete={index === 0 ? "email" : "off"}
                    placeholder="you@example.com"
                    className={INPUT_CLASS}
                  />

                  <p className="mt-2 text-xs leading-6 text-charcoal/50">
                    Providing an email address just lets us send you a reminder
                    with the wedding details closer to the date.
                  </p>
                </div>

                {/* Attendance */}
                <fieldset className="mt-10">
                  <legend className="mb-4 text-sm uppercase tracking-[0.15em] text-forest">
                    Will you be joining us?
                    <RequiredMark />
                  </legend>

                  <div className="grid gap-3 sm:grid-cols-2">
                    <label className="flex cursor-pointer items-center gap-3 border border-sage-light p-4 transition-colors hover:border-sage">
                      <input
                        type="radio"
                        name={`${person.key}.attendance`}
                        value="yes"
                        required
                        className="accent-sage"
                      />

                      <span className="text-charcoal">Yes</span>
                    </label>

                    <label className="flex cursor-pointer items-center gap-3 border border-sage-light p-4 transition-colors hover:border-sage">
                      <input
                        type="radio"
                        name={`${person.key}.attendance`}
                        value="no"
                        required
                        className="accent-sage"
                      />

                      <span className="text-charcoal">No</span>
                    </label>
                  </div>
                </fieldset>

                {/* Dietary requirements */}
                <div className="mt-10">
                  <label
                    htmlFor={`guest-${person.key}-dietary`}
                    className="mb-2 block text-sm uppercase tracking-[0.15em] text-forest"
                  >
                    Dietary Requirements
                  </label>

                  <textarea
                    id={`guest-${person.key}-dietary`}
                    name={`${person.key}.dietary`}
                    rows={3}
                    maxLength={500}
                    placeholder="Please let us know about any dietary requirements or allergies."
                    className={TEXTAREA_CLASS}
                  />
                </div>

                {/* Song request */}
                <div className="mt-8">
                  <label
                    htmlFor={`guest-${person.key}-song`}
                    className="mb-2 block text-sm uppercase tracking-[0.15em] text-forest"
                  >
                    Song Request
                  </label>

                  <input
                    id={`guest-${person.key}-song`}
                    name={`${person.key}.song`}
                    type="text"
                    maxLength={200}
                    placeholder="What song would get you on the dance floor?"
                    className={INPUT_CLASS}
                  />
                </div>

                {/* Message */}
                <div className="mt-8">
                  <label
                    htmlFor={`guest-${person.key}-message`}
                    className="mb-2 block text-sm uppercase tracking-[0.15em] text-forest"
                  >
                    Message for the Couple
                  </label>

                  <textarea
                    id={`guest-${person.key}-message`}
                    name={`${person.key}.message`}
                    rows={4}
                    maxLength={1000}
                    placeholder="Leave us a little note..."
                    className={TEXTAREA_CLASS}
                  />
                </div>
              </section>
            ))}
          </div>

          {/* Add another person + submit */}
          <div className="mt-8 flex flex-col items-center gap-5">
            <button
              type="button"
              onClick={addPerson}
              disabled={submitting}
              className="border border-sage px-7 py-3 text-sm uppercase tracking-[0.18em] text-forest transition-colors hover:border-forest hover:bg-sage-light/40 disabled:cursor-not-allowed disabled:opacity-40"
            >
              + Add another person
            </button>

            {error ? (
              <p role="alert" className="text-center text-sm leading-6 text-terracotta">
                {error}
              </p>
            ) : null}

            <button
              type="submit"
              disabled={submitting}
              className="bg-forest px-10 py-4 text-sm uppercase tracking-[0.2em] text-ivory transition-colors hover:bg-sage-dark disabled:cursor-not-allowed disabled:opacity-60"
            >
              {submitting ? "Submitting…" : "Submit RSVP"}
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
