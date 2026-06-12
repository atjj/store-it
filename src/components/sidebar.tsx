"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const Sidebar = ({
  fullName,
  avatar,
  email,
}: {
  fullName: string;
  avatar: string;
  email: string;
}) => {
  const pathname = usePathname();

  return (
    /* px-[36px] py-[32px] */
    <aside className="hidden remove-scrollbar overflow-auto md:block md:max-w-[70px] lg:max-w-[250px] xl:max-w-[340px] w-full py-[32px] pl-[16px] lg:pl-[36px]  min-h-screen">
      <Link className="flex justify-center lg:justify-start" href="/">
        <Image
          src="/logo-full-brand.svg"
          alt={"logo"}
          width={161}
          height={52}
          className="h-auto hidden lg:block"
        />
        <Image
          src="/logo-brand.svg"
          alt={"logo"}
          width={53}
          height={53}
          className="h-auto lg:hidden"
        />
      </Link>

      <nav className="flex flex-col space-y-[20px] mt-[55px] lg:mt-[72px]">
        <Link
          href="/"
          className={cn(
            "rounded-[12px] lg:rounded-[30px] lg:pl-[30px] py-[12px] lg:py-[17px] flex  items-center justify-center lg:justify-normal  gap-[18px] heading-5",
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
          <p className="hidden lg:block">Dashboard</p>
        </Link>
        <Link
          href="/documents"
          className={cn(
            "rounded-[14px] lg:rounded-[30px] lg:pl-[30px] py-[12px] lg:py-[17px] flex items-center justify-center lg:justify-normal gap-[18px] heading-5",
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
          <p className="hidden lg:block">Documents</p>
        </Link>
        <Link
          href="/images"
          className={cn(
            "rounded-[14px] lg:rounded-[30px] lg:pl-[30px] py-[12px] lg:py-[17px] flex items-center justify-center lg:justify-normal gap-[18px] heading-5",
            pathname === "/images" ? "bg-brand text-white" : "",
          )}
        >
          {" "}
          <Image src="/Images.svg" alt="Media" width={26} height={26} />{" "}
          <p className="hidden lg:block">Images</p>
        </Link>
        <Link
          href="/media"
          className={cn(
            "rounded-[14px] lg:rounded-[30px] lg:pl-[30px] py-[12px] lg:py-[17px] flex items-center justify-center lg:justify-normal gap-[18px] heading-5",
            pathname === "/media" ? "bg-brand text-white" : "",
          )}
        >
          {" "}
          <Image src="/Media.svg" alt="Media" width={26} height={26} />{" "}
          <p className="hidden lg:block">Media</p>
        </Link>
        <Link
          href="/others"
          className={cn(
            "rounded-[14px] lg:rounded-[30px] lg:pl-[30px] py-[12px] lg:py-[17px] flex items-center justify-center lg:justify-normal gap-[18px] heading-5",
            pathname === "/others" ? "bg-brand text-white" : "",
          )}
        >
          {" "}
          <Image src="/Other.svg" alt="Other" width={26} height={26} />{" "}
          <p className="hidden lg:block">Others</p>
        </Link>
      </nav>
      <div className="mt-[151px]">
        {" "}
        <Image
          src="/illustration-dashboard.svg"
          alt="dashboard-illustration"
          width={253}
          height={209}
          className="h-auto w-fit"
        />
      </div>
      <div className="mt-[34px] flex items-center gap-[14px]">
        <Image
          src={avatar}
          alt="thumbnail"
          width={54}
          height={54}
          className="object-cover rounded-[30px]"
        />
        <div>
          <h5 className="heading-5">{fullName}</h5>
          <p className="body-2 text-dusty-blue-gray">{email}</p>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
