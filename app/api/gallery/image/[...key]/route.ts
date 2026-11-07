import { GalleryConfigError, getPhotoObject } from "@/lib/gallery";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ key: string[] }> },
) {
  const { key } = await params;

  try {
    const photo = await getPhotoObject(key.join("/"));

    if (!photo) {
      return new Response("Not found", { status: 404 });
    }

    const contentLength = photo.headers.get("Content-Length");

    return new Response(photo.body, {
      headers: {
        "Content-Type":
          photo.headers.get("Content-Type") ?? "application/octet-stream",
        "Cache-Control": "public, max-age=31536000, immutable",
        ...(contentLength ? { "Content-Length": contentLength } : {}),
      },
    });
  } catch (error) {
    if (error instanceof GalleryConfigError) {
      return new Response("Photo sharing is not configured.", { status: 503 });
    }

    console.error("Failed to serve gallery photo:", error);

    return new Response("Could not load photo.", { status: 500 });
  }
}
