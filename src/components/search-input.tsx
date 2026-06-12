/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useEffect, useState } from "react";
import { Input } from "./ui/input";
import Image from "next/image";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { getFiles } from "@/lib/actions/file.actions";
import Thumbnail from "./thumbnail";
import { formatDateTime } from "@/lib/utils";
const SearchInput = () => {
  const [query, setQuery] = useState("");
  const searchParams = useSearchParams();
  const searchQuery = searchParams.get("searchText") || "";
  const [result, setResult] = useState([]);
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const path = usePathname();

  useEffect(() => {
    const fetchFiles = async () => {
      if (!query) {
        setResult([]);
        setOpen(false);
        return router.push(path.replace(searchParams.toString(), ""));
      }
      const files = await getFiles({ searchText: query });
      setResult(files.rows);
      setOpen(true);
    };
    fetchFiles();
  }, [query]);

  useEffect(() => {
    if (!searchQuery) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setQuery("");
    }
  }, [searchQuery]);

  const handleClickItem = (file: any) => {
    setOpen(false);
    setResult([]);
    router.push(
      `/${file.type === "video" || file.type === "audio" ? "media" : file.type + "s"}?searchText=${file.name}`,
    );
  };

  return (
    <div className="flex-1 relative max-w-[395px] xl:max-w-[482px] w-full flex items-center gap-[7px] shadow-custom h-[52px] px-5 rounded-[30px]">
      <Image src="/Search.svg" alt="search" width={20} height={20} />
      <Input
        value={query}
        placeholder="Search..."
        onChange={(e) => {
          setQuery(e.target.value);
        }}
        className="border-0 px-0 py-0 focus-visible:ring-0 subtitle-2"
      />
      {open && (
        <ul className="absolute left-0 top-15 bg-white w-full rounded-[30px] px-5 py-4 space-y-5">
          {result.map((file: any) => (
            <li
              className="flex items-center justify-between"
              key={file.$id}
              onClick={() => handleClickItem(file)}
            >
              <div className="flex items-center gap-4 cursor-pointer">
                <Thumbnail
                  type={file.type}
                  extension={file.extension}
                  url={file.url}
                  className="w-[52px] h-[52px] border"
                />
                <p className="subtitle-2 line-clamp-1 text-slate-blue-gray">
                  {file.name}
                </p>
              </div>
              <p className="text-sm text-slate-blue-gray text-end">
                {formatDateTime(file.$createdAt)}
              </p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default SearchInput;
