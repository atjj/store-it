"use client";
import Image from "next/image";
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Button } from "./ui/button";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import Link from "next/link";
import FileUploader from "./file-uploader";
import { signOutUser } from "@/lib/actions/user.actions";

const MobileNav = ({
  fullName,
  avatar,
  email,
  $id: ownerId,
  accountId,
}: {
  fullName: string;
  avatar: string;
  email: string;
  $id: string;
  accountId: string;
}) => {
  const pathname = usePathname();

  return (
    <header className="md:hidden py-[20px] px-4 flex items-center justify-between">
      <Image
        src="/logo-brand.svg"
        alt="logo"
        width={40}
        height={40}
        className="h-auto"
      />

      <Sheet>
        <SheetTrigger asChild>
          <Image src="/menu.svg" alt="menu" width={35} height={35} />
        </SheetTrigger>
        <SheetContent className="px-4">
          <SheetTitle className="my-4 flex items-center gap-[14px]">
            <Image
              src={avatar}
              alt="thumbnail"
              width={40}
              height={40}
              className="object-cover rounded-[30px]"
            />
            <div>
              <h5 className="heading-6">{fullName}</h5>
              <p className="caption text-dusty-blue-gray">{email}</p>
            </div>
          </SheetTitle>
          <nav className="mt-3 space-y-3">
            <Link
              href="/"
              className={cn(
                "rounded-[30px] pl-4 py-[12px] flex  items-center  gap-[18px] heading-5",
                pathname === "/" ? "bg-brand text-white" : "",
              )}
            >
              {" "}
              <Image
                src="/Dashboard.svg"
                alt="Dashboard"
                width={26}
                height={26}
              />{" "}
              <p>Dashboard</p>
            </Link>
            <Link
              href="/documents"
              className={cn(
                "rounded-[30px] pl-4 py-[12px] flex items-center gap-[18px] heading-5",
                pathname === "/documents" ? "bg-brand text-white" : "",
              )}
            >
              {" "}
              <Image
                src="/Documents.svg"
                alt="Documents"
                width={26}
                height={26}
              />{" "}
              <p>Documents</p>
            </Link>
            <Link
              href="/images"
              className={cn(
                "rounded-[30px] pl-4 py-[12px] flex items-center gap-[18px] heading-5",
                pathname === "/images" ? "bg-brand text-white" : "",
              )}
            >
              {" "}
              <Image
                src="/Images.svg"
                alt="Media"
                width={26}
                height={26}
              />{" "}
              <p>Images</p>
            </Link>
            <Link
              href="/media"
              className={cn(
                "rounded-[30px] pl-4 py-[12px] flex items-center gap-[18px] heading-5",
                pathname === "/media" ? "bg-brand text-white" : "",
              )}
            >
              {" "}
              <Image src="/Media.svg" alt="Media" width={26} height={26} />{" "}
              <p>Media</p>
            </Link>
            <Link
              href="/others"
              className={cn(
                "rounded-[30px] pl-4 py-[12px] flex items-center gap-[18px] heading-5",
                pathname === "/others" ? "bg-brand text-white" : "",
              )}
            >
              {" "}
              <Image src="/Other.svg" alt="Other" width={26} height={26} />{" "}
              <p>Others</p>
            </Link>
          </nav>
          <FileUploader ownerId={ownerId} accountId={accountId} />
          <Button
            variant="destructive"
            className="hover:bg-inherit cursor-pointer rounded-[30px] h-[40px] mt-4"
            onClick={async () => {
              await signOutUser();
            }}
          >
            <Image src="/logout.svg" alt="logout" width={24} height={24} />
            <p>Logout</p>
          </Button>
        </SheetContent>
      </Sheet>
    </header>
  );
};

export default MobileNav;
