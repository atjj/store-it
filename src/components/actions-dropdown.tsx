"use client";
import { Button } from "@/components/ui/button";
import { options } from "@/constants/index";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import Image from "next/image";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import Link from "next/link";
import {
  constructDownloadUrl,
  convertFileSize,
  formatDateTime,
} from "@/lib/utils";
import { useState } from "react";
import { Input } from "./ui/input";
import Thumbnail from "./thumbnail";
import {
  deleteFile,
  renameFile,
  updateFileUsers,
} from "@/lib/actions/file.actions";
import { usePathname } from "next/navigation";
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const ActionsDropdown = ({ file }: { file: any }) => {
  const path = usePathname();
  const [option, setOption] = useState<{
    label: string;
    value: string;
    icon: string;
  } | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [name, setName] = useState(file.name);
  const [emails, setEmails] = useState<string[]>([]);

  const handleAction = async () => {
    if (!option) return;
    let success = false;

    const actions = {
      rename: () =>
        renameFile({ fileId: file.$id, name, extension: file.extension, path }),
      share: () => {
        updateFileUsers({ fileId: file.$id, emails, path });
      },
      delete: () =>
        deleteFile({ fileId: file.$id, path, bucketFileId: file.bucketFileId }),
    };

    success = await actions[option.value as keyof typeof actions]();
    console.log(success);
    if (success) {
      setIsModalOpen(false);
    }
  };

  const handleRemoveUser = async (email: string) => {
    const updatedEmails = emails.filter((e) => e !== email);
    const success = await updateFileUsers({
      fileId: file.$id,
      emails: updatedEmails,
      path,
    });
    if (success) {
      setEmails(updatedEmails);
    }
    setIsModalOpen(false);
  };

  const renderDialogContent = () => {
    switch (option?.value) {
      case "rename":
        return (
          <Input
            type="text"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
            }}
            className="rounded-[30px] h-[35px]"
          />
        );
      case "details":
        return (
          <div>
            <div className="border-1 rounded-[12px] p-[14px] flex items-center gap-[15px]">
              <Thumbnail
                type={file.type}
                extension={file.extension}
                url={file.url}
                className="w-[52px] h-[52px]"
              />
              <div>
                <p className="subtitle-2">{file.name}</p>
                <p className="caption text-dusty-blue-gray">
                  {" "}
                  {formatDateTime(file.$createdAt)}
                </p>
              </div>
            </div>
            <ul className="mt-4 space-y-[18px]">
              <li className="grid items-center grid-cols-[113px_1fr]">
                <span className="!body-2 text-slate-blue-gray">Format:</span>
                <span className="subtitle-2 font-semibold">
                  {file.extension}
                </span>
              </li>
              <li className="grid items-center grid-cols-[113px_1fr]">
                <span className="!body-2 text-slate-blue-gray">
                  Dimensions:
                </span>
                <span className="subtitle-2 font-semibold">
                  {convertFileSize(file.size)}
                </span>
              </li>
              <li className="grid items-center grid-cols-[113px_1fr]">
                <span className="!body-2 text-slate-blue-gray">Owner:</span>
                <span className="subtitle-2 font-semibold">
                  {file.owner.fullName}
                </span>
              </li>
              <li className="grid items-center grid-cols-[113px_1fr]">
                <span className="!body-2 text-slate-blue-gray">Last edit:</span>
                <span className="subtitle-2 font-semibold">
                  {formatDateTime(file.$updatedAt)}
                </span>
              </li>
            </ul>
          </div>
        );
      case "share":
        return (
          <div>
            <div className="border-1 rounded-[12px] p-[14px] flex items-center gap-[15px] mb-[30px]">
              <Thumbnail
                type={file.type}
                extension={file.extension}
                url={file.url}
                className="w-[52px] h-[52px]"
              />
              <div>
                <p className="subtitle-2">{file.name}</p>
                <p className="caption text-dusty-blue-gray">
                  {" "}
                  {formatDateTime(file.$createdAt)}
                </p>
              </div>
            </div>
            <div className="mb-[30px]">
              <p className="subtitle-2 mb-[10px]">
                Share file with other users:
              </p>
              <Input
                type="email"
                value={emails}
                placeholder="Enter email address"
                className="!body-2 h-[40px] rounded-[30px] px-[20px] py-[16px]"
                onChange={(e) => {
                  setEmails(e.target.value.split(","));
                }}
              />
            </div>
            <div>
              <p className="flex justify-between mb-[20px]">
                <span className="!subtitle-2">Shared with</span>
                <span className="!subtitle-2 text-dusty-blue-gray">
                  {file.users.length} users
                </span>
              </p>
              <ul className="space-y-[3px]">
                {file.users.map((email: string) => (
                  <li key={email} className="flex justify-between items-center">
                    <p className="subtitle-2">{email}</p>
                    <Button
                      onClick={() => {
                        handleRemoveUser(email);
                      }}
                      className="cursor-pointer bg-white p-0"
                    >
                      <Image
                        src="/assets/icons/remove.svg"
                        alt="remove-user"
                        width={20}
                        height={20}
                      />
                    </Button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        );
      case "delete":
        return (
          <p className="text-center body-2">
            Are you sure you want move{" "}
            <span className="font-semibold">{file.name}</span> file to Trash?
          </p>
        );
      default:
        return null;
    }
  };

  return (
    <Dialog
      open={isModalOpen}
      onOpenChange={(isOpen) => {
        if (!isOpen) {
          setName(file.name);
          setEmails([]);
        }
        setIsModalOpen(isOpen);
      }}
    >
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Image
            src="/assets/icons/options.svg"
            alt="options"
            width={34}
            height={34}
          />
        </DropdownMenuTrigger>
        <DropdownMenuContent className="w-[170px]">
          <DropdownMenuGroup>
            <DropdownMenuLabel className="heading-3 text-slate-blue-gray">
              {file.name}
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            {options.map((option) => (
              <DropdownMenuItem
                key={option.value}
                onClick={() => {
                  setOption(option);
                }}
              >
                {option.value === "download" ? (
                  <Link
                    href={constructDownloadUrl(file.bucketFileId)}
                    download={file.name}
                    className="flex items-center gap-[12px]"
                  >
                    {" "}
                    <Image
                      src={option.icon}
                      alt={option.value}
                      width={30}
                      height={30}
                    />
                    <p>{option.label}</p>
                  </Link>
                ) : (
                  <DialogTrigger className="flex items-center gap-[12px] cursor-pointer">
                    <Image
                      src={option.icon}
                      alt={option.value}
                      width={30}
                      height={30}
                    />
                    <p>{option.label}</p>
                  </DialogTrigger>
                )}
              </DropdownMenuItem>
            ))}
          </DropdownMenuGroup>
        </DropdownMenuContent>
      </DropdownMenu>

      {/* Modal */}
      <DialogContent className="px-[26px] py-[20px]">
        <DialogHeader className="mb-[20px]">
          <DialogTitle className="text-center !heading-3">
            {option?.label}
          </DialogTitle>
        </DialogHeader>
        {renderDialogContent()}
        {option?.value !== "details" && (
          <DialogFooter className="!flex-col bg-white border-none">
            <DialogClose asChild>
              <Button
                variant="outline"
                className="cursor-pointer rounded-[41px] !button border-none shadow-custom h-[35px]"
              >
                Cancel
              </Button>
            </DialogClose>
            <Button
              type="submit"
              onClick={() => handleAction()}
              className="capitalize bg-brand cursor-pointer h-[35px] rounded-[41px] !button"
            >
              {option?.value}
            </Button>
          </DialogFooter>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default ActionsDropdown;
