"use client";
import Link from "next/link";
import Thumbnail from "./thumbnail";
import Image from "next/image";
import { convertFileSize, formatDateTime } from "@/lib/utils";
import ActionsDropdown from "./actions-dropdown";
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const Card = ({ file }: { file: any }) => {
  return (
    <Link
      href={file.url}
      target="_blanck"
      className="bg-white rounded-[18px] p-[18px]"
    >
      <div className="flex justify-between">
        <Thumbnail
          type={file.type}
          extension={file.extension}
          url={file.url}
          className="w-[82px] h-[82px]"
        />

        <div className="flex flex-col items-end justify-between">
          <ActionsDropdown file={file} />
          <p className="body-1">{convertFileSize(file.size)}</p>
        </div>
      </div>
      <div className="mt-[26px]">
        <p className="subtitle-2 line-clamp-1">{file.name}</p>
        <p className="body-2 mt-[10px] text-slate-blue-gray">
          {formatDateTime(file.$createdAt)}
        </p>
      </div>
    </Link>
  );
};

export default Card;
