declare type FileType = "document" | "image" | "video" | "audio" | "other";

interface UploadFileProps {
  file: File;
  ownerId: string;
  accountId: string;
  path: string;
}
