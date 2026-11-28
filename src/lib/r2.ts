import { S3Client, PutObjectCommand, GetObjectCommand } from "@aws-sdk/client-s3";

const endpoint = process.env.R2_ENDPOINT || "https://b537c9859d20ac6ea4c28c0e02ce8f02.r2.cloudflarestorage.com";
const accessKeyId = process.env.R2_ACCESS_KEY_ID || "";
const secretAccessKey = process.env.R2_SECRET_ACCESS_KEY || "";

export const r2Client = new S3Client({
  region: "auto",
  endpoint,
  credentials: {
    accessKeyId,
    secretAccessKey,
  },
});

export const R2_BUCKETS = {
  images: process.env.NEXT_PUBLIC_R2_IMAGES_BUCKET || "mulali-images",
  videos: process.env.NEXT_PUBLIC_R2_VIDEOS_BUCKET || "mulali-vedios",
};

export async function uploadToR2(
  fileBuffer: Buffer | Uint8Array,
  fileName: string,
  contentType: string,
  type: "image" | "video" = "image"
): Promise<{ url: string; key: string }> {
  const bucket = type === "video" ? R2_BUCKETS.videos : R2_BUCKETS.images;
  const key = `${Date.now()}-${fileName.replace(/\s+/g, "_")}`;

  const command = new PutObjectCommand({
    Bucket: bucket,
    Key: key,
    Body: fileBuffer,
    ContentType: contentType,
  });

  await r2Client.send(command);

  // الرابط العمومي للوصول
  const url = `${endpoint}/${bucket}/${key}`;
  return { url, key };
}
