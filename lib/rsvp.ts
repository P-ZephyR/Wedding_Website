import { d1Query, readD1Env } from "@/lib/d1";

// Server-only module: writes RSVP submissions to Cloudflare D1.

export class RsvpConfigError extends Error {
  constructor() {
    super("RSVP storage is not configured.");
    this.name = "RsvpConfigError";
  }
}

export class RsvpValidationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "RsvpValidationError";
  }
}

const MAX_RESPONSES_PER_SUBMISSION = 50;

const LIMITS = {
  name: 100,
  email: 254,
  dietary: 500,
  song: 200,
  message: 1000,
} as const;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function clean(value: unknown, maxLength: number): string {
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

export async function saveRsvps(input: unknown): Promise<number> {
  const env = readD1Env();

  if (!env) {
    throw new RsvpConfigError();
  }

  if (!Array.isArray(input) || input.length === 0) {
    throw new RsvpValidationError("Please complete at least one RSVP.");
  }

  if (input.length > MAX_RESPONSES_PER_SUBMISSION) {
    throw new RsvpValidationError(
      `Please submit at most ${MAX_RESPONSES_PER_SUBMISSION} RSVPs at a time.`,
    );
  }

  const submissionId = crypto.randomUUID();
  const createdAt = Date.now();

  const rows = input.map((entry, index) => {
    const label = `guest ${index + 1}`;

    if (!isRecord(entry)) {
      throw new RsvpValidationError(
        `Something went wrong with ${label}'s RSVP. Please try again.`,
      );
    }

    const firstName = clean(entry.firstName, LIMITS.name);
    const lastName = clean(entry.lastName, LIMITS.name);
    const email = clean(entry.email, LIMITS.email);
    const attending = entry.attending;

    if (!firstName) {
      throw new RsvpValidationError(
        `Please enter a first name for ${label}.`,
      );
    }

    if (!lastName) {
      throw new RsvpValidationError(`Please enter a last name for ${label}.`);
    }

    if (attending !== "yes" && attending !== "no") {
      throw new RsvpValidationError(
        `Please tell us whether ${label} will be joining us.`,
      );
    }

    if (email && !EMAIL_PATTERN.test(email)) {
      throw new RsvpValidationError(
        `Please enter a valid email address for ${label}, or leave it blank.`,
      );
    }

    return {
      id: crypto.randomUUID(),
      submissionId,
      firstName,
      lastName,
      email: email || null,
      attending,
      dietary: clean(entry.dietary, LIMITS.dietary) || null,
      song: clean(entry.song, LIMITS.song) || null,
      message: clean(entry.message, LIMITS.message) || null,
      createdAt,
    };
  });

  for (const row of rows) {
    await d1Query(
      env,
      `INSERT INTO rsvps (id, submission_id, first_name, last_name, email, attending, dietary, song, message, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        row.id,
        row.submissionId,
        row.firstName,
        row.lastName,
        row.email,
        row.attending,
        row.dietary,
        row.song,
        row.message,
        row.createdAt,
      ],
    );
  }

  return rows.length;
}
