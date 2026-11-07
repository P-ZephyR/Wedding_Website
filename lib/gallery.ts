import { AwsClient } from "aws4fetch";

// Server-only module: uses Cloudflare API credentials. Never import this from
// a client component.

export const MAX_UPLOAD_BYTES = 10 * 1024 * 1024;

const ALLOWED_TYPES = new Map([
  ["image/jpeg", "jpg"],
  ["image/png", "png"],
  ["image/webp", "webp"],
  ["image/gif", "gif"],
  ["image/avif", "avif"],
]);

const PHOTO_KEY_PATTERN =
  /^\d{4}-\d{2}-\d{2}\/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\.(jpg|png|webp|gif|avif)$/i;

export class GalleryConfigError extends Error {
  constructor() {
    super("Gallery storage is not configured.");
    this.name = "GalleryConfigError";
  }
}

export class GalleryValidationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "GalleryValidationError";
  }
}

type GalleryEnv = {
  accountId: string;
  apiToken: string;
  databaseId: string;
  r2AccessKeyId: string;
  r2SecretAccessKey: string;
  r2Bucket: string;
};

export type PhotoRecord = {
  id: string;
  key: string;
  uploader: string | null;
  content_type: string;
  size: number;
  created_at: number;
};

export type PublicPhoto = {
  id: string;
  url: string;
  uploader: string | null;
  createdAt: number;
};

function readEnv(): GalleryEnv | null {
  const accountId = process.env.CLOUDFLARE_ACCOUNT_ID?.trim();
  const apiToken = process.env.CLOUDFLARE_API_TOKEN?.trim();
  const databaseId = process.env.CLOUDFLARE_D1_DATABASE_ID?.trim();
  const r2AccessKeyId = process.env.R2_ACCESS_KEY_ID?.trim();
  const r2SecretAccessKey = process.env.R2_SECRET_ACCESS_KEY?.trim();
  const r2Bucket = process.env.R2_BUCKET?.trim();

  if (
    !accountId ||
    !apiToken ||
    !databaseId ||
    !r2AccessKeyId ||
    !r2SecretAccessKey ||
    !r2Bucket
  ) {
    return null;
  }

  return {
    accountId,
    apiToken,
    databaseId,
    r2AccessKeyId,
    r2SecretAccessKey,
    r2Bucket,
  };
}

function requireEnv(): GalleryEnv {
  const env = readEnv();

  if (!env) {
    throw new GalleryConfigError();
  }

  return env;
}

function createR2Client(env: GalleryEnv) {
  return new AwsClient({
    accessKeyId: env.r2AccessKeyId,
    secretAccessKey: env.r2SecretAccessKey,
    service: "s3",
    region: "auto",
  });
}

function r2ObjectUrl(env: GalleryEnv, key: string) {
  return `https://${env.accountId}.r2.cloudflarestorage.com/${env.r2Bucket}/${key}`;
}

async function d1Query<T>(
  env: GalleryEnv,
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

export async function listPhotos(): Promise<PhotoRecord[]> {
  const env = requireEnv();

  return d1Query<PhotoRecord>(
    env,
    "SELECT id, key, uploader, content_type, size, created_at FROM photos ORDER BY created_at DESC LIMIT 500",
  );
}

export async function savePhoto(input: {
  file: File;
  uploader: string | null;
}): Promise<PhotoRecord> {
  const env = requireEnv();
  const { file } = input;
  const extension = ALLOWED_TYPES.get(file.type);

  if (!extension) {
    throw new GalleryValidationError(
      "Please upload a JPEG, PNG, WebP, GIF or AVIF photo.",
    );
  }

  if (file.size === 0) {
    throw new GalleryValidationError(
      "That file is empty. Please choose another photo.",
    );
  }

  if (file.size > MAX_UPLOAD_BYTES) {
    throw new GalleryValidationError("Photos must be 10 MB or smaller.");
  }

  const id = crypto.randomUUID();
  const key = `${new Date().toISOString().slice(0, 10)}/${id}.${extension}`;
  const uploader = input.uploader?.trim().slice(0, 50) || null;
  const createdAt = Date.now();
  const body = await file.arrayBuffer();

  const upload = await createR2Client(env).fetch(r2ObjectUrl(env, key), {
    method: "PUT",
    headers: {
      "Content-Type": file.type,
      "Cache-Control": "public, max-age=31536000, immutable",
    },
    body,
  });

  if (!upload.ok) {
    throw new Error(`Could not store the photo (R2 responded ${upload.status}).`);
  }

  await d1Query(
    env,
    "INSERT INTO photos (id, key, uploader, content_type, size, created_at) VALUES (?, ?, ?, ?, ?, ?)",
    [id, key, uploader, file.type, file.size, createdAt],
  );

  return {
    id,
    key,
    uploader,
    content_type: file.type,
    size: file.size,
    created_at: createdAt,
  };
}

export async function getPhotoObject(key: string): Promise<Response | null> {
  if (!PHOTO_KEY_PATTERN.test(key)) {
    return null;
  }

  const env = requireEnv();
  const response = await createR2Client(env).fetch(r2ObjectUrl(env, key), {
    method: "GET",
  });

  return response.ok ? response : null;
}

export function toPublicPhoto(photo: PhotoRecord): PublicPhoto {
  return {
    id: photo.id,
    url: `/api/gallery/image/${photo.key
      .split("/")
      .map(encodeURIComponent)
      .join("/")}`,
    uploader: photo.uploader,
    createdAt: photo.created_at,
  };
}
