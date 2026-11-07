"use client";

/* eslint-disable @next/next/no-img-element */

import { FormEvent, useCallback, useEffect, useRef, useState } from "react";

type Photo = {
  id: string;
  url: string;
  uploader: string | null;
  createdAt: number;
};

type GalleryResponse = {
  photos?: Photo[];
  error?: string;
};

type UploadResponse = {
  photo?: Photo;
  error?: string;
};

const POLL_INTERVAL = 8000;
const MAX_FILE_BYTES = 10 * 1024 * 1024;
const ACCEPTED_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
  "image/avif",
]);
const ACCEPT_ATTRIBUTE = Array.from(ACCEPTED_TYPES).join(",");

export default function GalleryLive() {
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [uploader, setUploader] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [dragActive, setDragActive] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [lightbox, setLightbox] = useState<Photo | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const requestInFlight = useRef(false);
  const version = useRef(0);

  const loadPhotos = useCallback(async (initial = false) => {
    if (requestInFlight.current) return;

    requestInFlight.current = true;
    const requestedVersion = version.current;

    try {
      const response = await fetch("/api/gallery", { cache: "no-store" });
      const data = (await response.json().catch(() => null)) as
        | GalleryResponse
        | null;

      if (requestedVersion !== version.current) return;

      if (!response.ok) {
        if (initial) {
          setLoadError(data?.error ?? "Could not load the gallery.");
        }
        return;
      }

      setPhotos(data?.photos ?? []);
      setLoadError(null);
    } catch {
      if (initial && requestedVersion === version.current) {
        setLoadError(
          "Could not load the gallery. Check your connection and try again.",
        );
      }
    } finally {
      requestInFlight.current = false;
      if (initial) setLoading(false);
    }
  }, []);

  useEffect(() => {
    // Kick off the first load on the next tick so the effect only subscribes
    // to external updates rather than setting state during render.
    const initialLoad = window.setTimeout(() => loadPhotos(true), 0);

    const interval = window.setInterval(() => {
      if (document.visibilityState === "visible") loadPhotos();
    }, POLL_INTERVAL);

    const handleVisibility = () => {
      if (document.visibilityState === "visible") loadPhotos();
    };

    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      window.clearTimeout(initialLoad);
      window.clearInterval(interval);
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, [loadPhotos]);

  // Revoke the preview object URL when it is replaced or the component unmounts.
  useEffect(() => {
    return () => {
      if (preview) URL.revokeObjectURL(preview);
    };
  }, [preview]);

  useEffect(() => {
    if (!lightbox) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setLightbox(null);
    };

    window.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [lightbox]);

  function retryLoad() {
    setLoading(true);
    loadPhotos(true);
  }

  function selectFile(nextFile: File | null) {
    setUploadError(null);

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }

    if (!nextFile) {
      setFile(null);
      setPreview(null);
      return;
    }

    if (!ACCEPTED_TYPES.has(nextFile.type)) {
      setUploadError("Please choose a JPEG, PNG, WebP, GIF or AVIF photo.");
      return;
    }

    if (nextFile.size > MAX_FILE_BYTES) {
      setUploadError("Photos must be 10 MB or smaller.");
      return;
    }

    setFile(nextFile);
    setPreview(URL.createObjectURL(nextFile));
  }

  async function handleUpload(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!file || uploading) return;

    setUploading(true);
    setUploadError(null);

    try {
      const formData = new FormData();
      formData.append("file", file);

      if (uploader.trim()) {
        formData.append("uploader", uploader.trim());
      }

      const response = await fetch("/api/gallery", {
        method: "POST",
        body: formData,
      });
      const data = (await response.json().catch(() => null)) as
        | UploadResponse
        | null;
      const uploadedPhoto = data?.photo;

      if (!response.ok || !uploadedPhoto) {
        setUploadError(
          data?.error ?? "That upload didn't work. Please try again.",
        );
        return;
      }

      version.current += 1;
      setPhotos((current) => [
        uploadedPhoto,
        ...current.filter((photo) => photo.id !== uploadedPhoto.id),
      ]);
      setUploader("");
      selectFile(null);
      loadPhotos();
    } catch {
      setUploadError("That upload didn't work. Please try again.");
    } finally {
      setUploading(false);
    }
  }

  return (
    <div>
      {/* Upload Panel */}
      <div className="grid gap-10 border border-sage-light bg-white/40 p-6 md:grid-cols-2 md:p-10">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-sage-dark">
            Add to the gallery
          </p>

          <h2 className="mt-2 font-serif text-3xl text-forest md:text-4xl">
            Share a Moment
          </h2>

          <div className="my-6 h-px w-16 bg-sage" />

          <p className="max-w-md leading-8 text-charcoal/70">
            Upload your photos from the night and they&apos;ll appear here for
            everyone to enjoy.
          </p>

          <p className="mt-4 text-xs uppercase tracking-[0.15em] text-charcoal/45">
            Up to 10 MB · JPEG, PNG, WebP, GIF or AVIF
          </p>
        </div>

        <form onSubmit={handleUpload} className="flex flex-col gap-5">
          <div>
            <label
              htmlFor="uploader"
              className="mb-2 block text-xs uppercase tracking-[0.15em] text-forest"
            >
              Your name{" "}
              <span className="text-charcoal/40">(optional)</span>
            </label>

            <input
              id="uploader"
              name="uploader"
              type="text"
              maxLength={50}
              value={uploader}
              onChange={(event) => setUploader(event.target.value)}
              placeholder="So we know who to thank"
              className="w-full border-b border-sage bg-transparent px-1 py-3 text-charcoal outline-none transition-colors placeholder:text-charcoal/40 focus:border-forest"
            />
          </div>

          <div>
            <label
              onDragOver={(event) => {
                event.preventDefault();
                setDragActive(true);
              }}
              onDragLeave={() => setDragActive(false)}
              onDrop={(event) => {
                event.preventDefault();
                setDragActive(false);
                selectFile(event.dataTransfer.files?.[0] ?? null);
              }}
              className={`flex cursor-pointer flex-col items-center justify-center border border-dashed px-6 py-8 text-center transition-colors ${
                dragActive
                  ? "border-forest bg-sage-light/40"
                  : "border-sage bg-background/50 hover:border-sage-dark"
              }`}
            >
              <span className="font-serif text-xl text-forest">
                {file ? "Choose a different photo" : "Choose a photo"}
              </span>

              <span className="mt-1 text-xs uppercase tracking-[0.15em] text-charcoal/45">
                or drag and drop
              </span>

              <input
                ref={fileInputRef}
                type="file"
                accept={ACCEPT_ATTRIBUTE}
                className="sr-only"
                onChange={(event) =>
                  selectFile(event.target.files?.[0] ?? null)
                }
              />
            </label>
          </div>

          {preview ? (
            <div className="relative overflow-hidden border border-sage-light">
              <img
                src={preview}
                alt="Preview of the selected photo"
                className="max-h-64 w-full object-cover"
              />

              <button
                type="button"
                onClick={() => selectFile(null)}
                aria-label="Remove selected photo"
                className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-charcoal/70 text-lg leading-none text-background transition-colors hover:bg-charcoal"
              >
                &times;
              </button>
            </div>
          ) : null}

          {uploadError ? (
            <p role="alert" className="text-sm leading-6 text-terracotta">
              {uploadError}
            </p>
          ) : null}

          <button
            type="submit"
            disabled={!file || uploading}
            className="border border-forest px-8 py-3 text-sm uppercase tracking-[0.18em] text-forest transition-colors hover:bg-forest hover:text-background disabled:cursor-not-allowed disabled:opacity-40"
          >
            {uploading ? "Uploading…" : "Upload Photo"}
          </button>
        </form>
      </div>

      {/* Gallery */}
      <div className="mt-14 flex flex-wrap items-end justify-between gap-4 border-b border-sage-light pb-4">
        <div>
          <p className="text-xs uppercase tracking-[0.22em] text-sage-dark">
            Guest photos
          </p>

          <h2 className="mt-1 font-serif text-3xl text-forest">
            The Live Gallery
          </h2>
        </div>

        <div className="flex items-center gap-5">
          <p
            aria-live="polite"
            className="text-xs uppercase tracking-[0.15em] text-charcoal/50"
          >
            {photos.length === 0
              ? "No photos yet"
              : `${photos.length} ${photos.length === 1 ? "photo" : "photos"}`}
          </p>

          <span className="flex items-center gap-2 text-xs uppercase tracking-[0.15em] text-sage-dark">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-sage" />
            Live
          </span>
        </div>
      </div>

      {loading && photos.length === 0 ? (
        <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
          {Array.from({ length: 8 }).map((_, index) => (
            <div
              key={index}
              className="aspect-[4/5] animate-pulse bg-sage-light"
            />
          ))}
        </div>
      ) : loadError ? (
        <div className="mt-8 border border-sage-light bg-white/40 px-6 py-14 text-center">
          <p className="font-serif text-2xl text-forest">
            The gallery couldn&apos;t load
          </p>

          <p className="mx-auto mt-2 max-w-md text-sm leading-7 text-charcoal/60">
            {loadError}
          </p>

          <button
            type="button"
            onClick={retryLoad}
            className="mt-7 border border-forest px-6 py-3 text-xs uppercase tracking-[0.18em] text-forest transition-colors hover:bg-forest hover:text-background"
          >
            Try again
          </button>
        </div>
      ) : photos.length === 0 ? (
        <div className="mt-8 border border-sage-light bg-white/40 px-6 py-16 text-center">
          <p className="font-serif text-2xl text-forest">No photos yet</p>

          <p className="mt-2 text-sm leading-7 text-charcoal/60">
            Be the first to share a moment from the night.
          </p>
        </div>
      ) : (
        <ul className="mt-8 columns-2 gap-4 [&>li]:mb-4 md:columns-3 lg:columns-4">
          {photos.map((photo) => (
            <li key={photo.id} className="break-inside-avoid">
              <button
                type="button"
                onClick={() => setLightbox(photo)}
                className="group relative block w-full overflow-hidden bg-sage-light"
                aria-label={
                  photo.uploader
                    ? `View photo uploaded by ${photo.uploader}`
                    : "View guest photo"
                }
              >
                <img
                  src={photo.url}
                  alt={
                    photo.uploader
                      ? `Photo uploaded by ${photo.uploader}`
                      : "Guest photo"
                  }
                  loading="lazy"
                  className="w-full transition-transform duration-500 group-hover:scale-[1.02]"
                />

                {photo.uploader ? (
                  <span className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-charcoal/75 to-transparent px-3 pb-2 pt-10 text-left text-xs uppercase tracking-[0.15em] text-background opacity-0 transition-opacity group-hover:opacity-100">
                    {photo.uploader}
                  </span>
                ) : null}
              </button>
            </li>
          ))}
        </ul>
      )}

      {lightbox ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Photo preview"
          onClick={() => setLightbox(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal/95 p-4 md:p-8"
        >
          <button
            type="button"
            onClick={() => setLightbox(null)}
            className="absolute right-5 top-5 text-xs uppercase tracking-[0.18em] text-background/75 transition-colors hover:text-background"
          >
            Close
          </button>

          <figure
            className="max-h-full max-w-5xl"
            onClick={(event) => event.stopPropagation()}
          >
            <img
              src={lightbox.url}
              alt={
                lightbox.uploader
                  ? `Photo uploaded by ${lightbox.uploader}`
                  : "Guest photo"
              }
              className="max-h-[85vh] w-auto max-w-full object-contain"
            />

            {lightbox.uploader ? (
              <figcaption className="mt-4 text-center text-xs uppercase tracking-[0.2em] text-background/60">
                {lightbox.uploader}
              </figcaption>
            ) : null}
          </figure>
        </div>
      ) : null}
    </div>
  );
}
