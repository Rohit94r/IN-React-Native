import { PutObjectCommand, S3Client } from "@aws-sdk/client-s3";
import { randomUUID } from "crypto";
import { env } from "../../../config/env";
import { AppError } from "../../../lib/errors";

export class R2Service {
  private client = env.R2_ENDPOINT
    ? new S3Client({
        region: "auto",
        endpoint: env.R2_ENDPOINT,
        credentials: {
          accessKeyId: env.R2_ACCESS_KEY_ID ?? "",
          secretAccessKey: env.R2_SECRET_ACCESS_KEY ?? ""
        }
      })
    : null;

  async upload(buffer: Buffer, mimeType: string, folder: string) {
    const ext = mimeType.split("/")[1]?.replace("quicktime", "mov") || "bin";
    const key = `${folder}/${randomUUID()}.${ext}`;
    if (!this.client || !env.R2_PUBLIC_BASE_URL) {
      if (env.NODE_ENV === "production") throw new AppError(500, "R2 is not configured", "STORAGE_UNAVAILABLE");
      return { key, url: `https://local-r2.example/${key}` };
    }
    await this.client.send(
      new PutObjectCommand({
        Bucket: env.R2_BUCKET,
        Key: key,
        Body: buffer,
        ContentType: mimeType
      })
    );
    return { key, url: `${env.R2_PUBLIC_BASE_URL.replace(/\/$/, "")}/${key}` };
  }
}
