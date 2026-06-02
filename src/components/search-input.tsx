"use client";

import { Input } from "./ui/input";
import Image from "next/image";
const SearchInput = () => {
  return (
    <div className="flex-1 max-w-[320px] xl:max-w-[482px] flex items-center gap-[7px] shadow-custom h-[52px] px-5 rounded-[30px]">
      <Image src="/Search.svg" alt="search" width={20} height={20} />
      <Input className="border-0 px-0 py-0 focus-visible:ring-0 subtitle-2" />
    </div>
  );
};

export default SearchInput;
