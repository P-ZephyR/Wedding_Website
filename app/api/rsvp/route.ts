import {
  RsvpConfigError,
  RsvpValidationError,
  saveRsvps,
} from "@/lib/rsvp";

const NO_STORE = { "Cache-Control": "no-store" };

export async function POST(request: Request) {
  let payload: unknown;

  try {
    payload = await request.json();
  } catch {
    return Response.json(
      { error: "We couldn't read that RSVP. Please try again." },
      { status: 400, headers: NO_STORE },
    );
  }

  const responses =
    typeof payload === "object" && payload !== null
      ? (payload as { responses?: unknown }).responses
      : undefined;

  try {
    const inserted = await saveRsvps(responses);

    return Response.json({ inserted }, { status: 201, headers: NO_STORE });
  } catch (error) {
    if (error instanceof RsvpValidationError) {
      return Response.json(
        { error: error.message },
        { status: 400, headers: NO_STORE },
      );
    }

    if (error instanceof RsvpConfigError) {
      return Response.json(
        { error: "RSVP submissions aren't available right now." },
        { status: 503, headers: NO_STORE },
      );
    }

    console.error("Failed to save RSVP:", error);

    return Response.json(
      { error: "We couldn't save your RSVP. Please try again." },
      { status: 500, headers: NO_STORE },
    );
  }
}
