import {
  GalleryConfigError,
  GalleryValidationError,
  MAX_UPLOAD_BYTES,
  listPhotos,
  savePhoto,
  toPublicPhoto,
} from "@/lib/gallery";

const NO_STORE = { "Cache-Control": "no-store" };

export async function GET() {
  try {
    const photos = await listPhotos();

    return Response.json(
      { photos: photos.map(toPublicPhoto) },
      { headers: NO_STORE },
    );
  } catch (error) {
    if (error instanceof GalleryConfigError) {
      return Response.json(
        { error: "Photo sharing isn't available right now." },
        { status: 503, headers: NO_STORE },
      );
    }

    console.error("Failed to load gallery:", error);

    return Response.json(
      { error: "Could not load the gallery." },
      { status: 500, headers: NO_STORE },
    );
  }
}

export async function POST(request: Request) {
  try {
    const contentLength = Number(request.headers.get("content-length") ?? 0);

    if (contentLength > MAX_UPLOAD_BYTES + 1024 * 1024) {
      return Response.json(
        { error: "Photos must be 10 MB or smaller." },
        { status: 413 },
      );
    }

    const formData = await request.formData();
    const file = formData.get("file");
    const uploader = formData.get("uploader");

    if (!(file instanceof File)) {
      return Response.json(
        { error: "Please choose a photo to upload." },
        { status: 400 },
      );
    }

    const photo = await savePhoto({
      file,
      uploader: typeof uploader === "string" ? uploader : null,
    });

    return Response.json({ photo: toPublicPhoto(photo) }, { status: 201 });
  } catch (error) {
    if (error instanceof GalleryValidationError) {
      return Response.json({ error: error.message }, { status: 400 });
    }

    if (error instanceof GalleryConfigError) {
      return Response.json(
        { error: "Photo sharing isn't available right now." },
        { status: 503 },
      );
    }

    console.error("Failed to upload gallery photo:", error);

    return Response.json(
      { error: "That upload didn't work. Please try again." },
      { status: 500 },
    );
  }
}
