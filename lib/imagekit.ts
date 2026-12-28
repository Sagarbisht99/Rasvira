import "server-only";

import { randomUUID } from "node:crypto";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import ImageKit from "@imagekit/nodejs";

export const MAX_UPLOAD_BYTES = 8 * 1024 * 1024;

const EXTENSIONS: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/jpg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/avif": "avif",
  "image/gif": "gif",
};

export const ALLOWED_UPLOAD_FOLDERS = [
  "products",
  "categories",
  "blogs",
  "site",
  "testimonials",
] as const;

export class UploadError extends Error {
  status: number;
  constructor(message: string, status = 400) {
    super(message);
    this.name = "UploadError";
    this.status = status;
  }
}

export type UploadResult = {
  url: string;
  provider: "imagekit" | "local";
  fileId?: string;
  name: string;
  size: number;
};

export function isImageKitConfigured(): boolean {
  return Boolean(process.env.IMAGEKIT_PRIVATE_KEY?.trim());
}

function sanitizeFolder(folder: string): string {
  const safe = folder
    .toLowerCase()
    .replace(/[^a-z0-9-]/g, "")
    .slice(0, 40);
  return (ALLOWED_UPLOAD_FOLDERS as readonly string[]).includes(safe)
    ? safe
    : "site";
}

function safeBaseName(name: string): string {
  const base = name
    .replace(/\.[^.]+$/, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 48);
  return base || "image";
}

export async function uploadImage(
  file: File,
  folderInput = "site",
): Promise<UploadResult> {
  if (!(file instanceof File)) {
    throw new UploadError("Choose an image file to upload.");
  }
  if (file.size <= 0) {
    throw new UploadError("The selected file is empty.");
  }
  if (file.size > MAX_UPLOAD_BYTES) {
    throw new UploadError("Images must be 8 MB or smaller.", 413);
  }

  const mime = file.type.toLowerCase() || "application/octet-stream";
  const extension = EXTENSIONS[mime];
  if (!extension) {
    throw new UploadError(
      "Unsupported image type. Upload a JPG, PNG, WebP, AVIF or GIF image.",
    );
  }

  const folder = sanitizeFolder(folderInput);
  const fileName = `${safeBaseName(file.name)}-${randomUUID().slice(0, 8)}.${extension}`;
  const bytes = await file.arrayBuffer();

  if (isImageKitConfigured()) {
    try {
      const client = new ImageKit({
        privateKey: process.env.IMAGEKIT_PRIVATE_KEY as string,
      });

      const response = await client.files.upload({
        file: new File([bytes], fileName, { type: mime }),
        fileName,
        folder: `/rasvira/${folder}`,
        useUniqueFileName: true,
      });

      if (!response.url) {
        throw new Error("ImageKit did not return a file URL.");
      }

      return {
        url: response.url,
        provider: "imagekit",
        fileId: response.fileId ?? undefined,
        name: response.name ?? fileName,
        size: response.size ?? file.size,
      };
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Unknown ImageKit error.";
      console.error("[imagekit] Upload failed:", message);
      throw new UploadError(
        `ImageKit upload failed: ${message}`,
        502,
      );
    }
  }

  if (process.env.NODE_ENV === "production") {
    throw new UploadError(
      "ImageKit is not configured. Set IMAGEKIT_PRIVATE_KEY, IMAGEKIT_PUBLIC_KEY and IMAGEKIT_URL_ENDPOINT to upload images in production.",
      503,
    );
  }

  // Local development convenience when ImageKit keys are absent.
  const relativeDir = path.join("uploads", folder);
  const absoluteDir = path.join(process.cwd(), "public", relativeDir);
  await mkdir(absoluteDir, { recursive: true });
  await writeFile(path.join(absoluteDir, fileName), Buffer.from(bytes));

  return {
    url: `/${relativeDir.split(path.sep).join("/")}/${fileName}`,
    provider: "local",
    name: fileName,
    size: file.size,
  };
}
