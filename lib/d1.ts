// Shared Cloudflare D1 helper.
//
// Server-only: uses a Cloudflare API token. Never import this from a client
// component.

export type D1Env = {
  accountId: string;
  apiToken: string;
  databaseId: string;
};

export function readD1Env(): D1Env | null {
  const accountId = process.env.CLOUDFLARE_ACCOUNT_ID?.trim();
  const apiToken = process.env.CLOUDFLARE_API_TOKEN?.trim();
  const databaseId = process.env.CLOUDFLARE_D1_DATABASE_ID?.trim();

  if (!accountId || !apiToken || !databaseId) {
    return null;
  }

  return { accountId, apiToken, databaseId };
}

export async function d1Query<T>(
  env: D1Env,
  sql: string,
  params: unknown[] = [],
): Promise<T[]> {
  const response = await fetch(
    `https://api.cloudflare.com/client/v4/accounts/${env.accountId}/d1/database/${env.databaseId}/query`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${env.apiToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ sql, params }),
      cache: "no-store",
    },
  );

  const payload = (await response.json().catch(() => null)) as {
    success?: boolean;
    errors?: { message?: string }[];
    result?: { results?: T[] }[];
  } | null;

  if (!response.ok || !payload?.success) {
    throw new Error(
      payload?.errors?.[0]?.message ??
        `D1 request failed with status ${response.status}.`,
    );
  }

  return payload.result?.[0]?.results ?? [];
}
