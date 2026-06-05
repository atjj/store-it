import Header from "@/components/header";
import MobileNav from "@/components/mobile-nav";
import Sidebar from "@/components/sidebar";
import { getCurrentUser } from "@/lib/actions/user.actions";
import { redirect } from "next/navigation";
import React from "react";

const Layout = async ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => {
  const currentUser = await getCurrentUser();

  if (!currentUser) {
    return redirect("/sign-in");
  }

  return (
    <div className="flex h-screen">
      <Sidebar {...currentUser} />
      <div className="flex flex-col justify-between flex-1 h-full md:px-4 md:px-[30px] lg:px-[40px] lg:pb-[10px] xl:pb-[32px]">
        <Header userId={currentUser.$id} accountId={currentUser.accountId} />
        <MobileNav {...currentUser} />
        <div className="remove-scrollbar h-full overflow-auto flex-1 border-1 md:rounded-[30px] px-4 md:px-[40px] py-6 md:py-[34px] bg-light-200">
          {children}
        </div>
      </div>
    </div>
  );
};

export default Layout;
