import React from "react";
import Image from "next/image";

const Layout = ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => {
  return (
    <div className="flex min-h-screen">
      <section className="hidden md:block p-10 bg-brand w-2/5">
        <div className="max-w-[430px]">
          <div>
            <Image
              src="/Logo.svg"
              alt={"logo"}
              width={200}
              height={81}
              className="h-auto w-fit"
            />
          </div>
          <div className="space-y-5 mt-12">
            <h1 className="h1 text-white">Manage your files the best way</h1>
            <p className="body-1 text-white">
              Awesome, we&apos;ve created the perfect place for you to store all
              your documents.
            </p>
          </div>
          <div className="mt-10 flex justify-center">
            <Image
              src="/Illustration.svg"
              width={342}
              height={342}
              loading="eager"
              className="w-fit h-auto"
              alt="illustration"
            />
          </div>
        </div>
      </section>
      <div className="max-w-[580px] px-4 md:px-0 w-full mx-auto flex flex-col justify-center">
        <div className="mx-auto mt-7 mb-15 md:hidden">
          <Image
            src={"/logo-full-brand.svg"}
            alt={"Logo"}
            width={200}
            height={81}
            loading="eager"
            className="h-auto w-[200px]"
          />
        </div>

        {children}
      </div>
    </div>
  );
};

export default Layout;
