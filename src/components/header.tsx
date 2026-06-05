import { signOutUser } from "@/lib/actions/user.actions";
import FileUploader from "./file-uploader";
import SearchInput from "./search-input";
import { Button } from "./ui/button";
import Image from "next/image";
const Header = ({
  userId,
  accountId,
}: {
  userId: string;
  accountId: string;
}) => {
  return (
    <header className="hidden py-[32px] md:flex md:justify-between md:items-center">
      <SearchInput />
      <div className="flex items-center">
        <FileUploader ownerId={userId} accountId={accountId} />
        <form
          action={async () => {
            "use server";

            await signOutUser();
          }}
        >
          <Button variant="ghost" className="hover:bg-inherit cursor-pointer">
            <Image src="/logout.svg" alt="logout" width={24} height={24} />
          </Button>
        </form>
      </div>
    </header>
  );
};

export default Header;
