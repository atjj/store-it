"use client";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import Image from "next/image";
import { Images } from "lucide-react";
import { sendEmailOTP, verifySecret } from "@/lib/actions/user.actions";
import { useRouter } from "next/navigation";

const OtpModal = ({
  email,
  accountId,
}: {
  email: string;
  accountId: string;
}) => {
  const router = useRouter();
  const [isOpen, setOpen] = useState(true);
  const [password, setPassword] = useState("");
  const [isLoading, setLoading] = useState(false);

  const handleSubmit = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    setLoading(true);

    try {
      const sessionId = await verifySecret({ accountId, password });

      if (sessionId) {
        router.push("/");
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const handleResendOtp = async () => {
    await sendEmailOTP({ email });
  };
  return (
    <AlertDialog open={isOpen} onOpenChange={setOpen}>
      <AlertDialogContent className="py-[40px] md:px-[36px] rounded-[20px] data-[size=default]:!max-w-[550px]">
        <AlertDialogHeader className="relative flex justify-center">
          <AlertDialogTitle className="!heading-2">Enter OTP</AlertDialogTitle>
          <Image
            src="/close-dark.svg"
            width={16}
            height={16}
            alt="close"
            className="absolute right-0 cursor-pointer"
            onClick={() => setOpen(false)}
          />
        </AlertDialogHeader>
        <AlertDialogDescription className="text-center !body-2">
          We&apos;ve sent a code to {email}
        </AlertDialogDescription>

        <InputOTP maxLength={6} value={password} onChange={setPassword}>
          <InputOTPGroup className="w-full justify-between text-brand">
            <InputOTPSlot
              className="!rounded-[12px] h-[45px] w-[40px] md:h-[80px] md:w-[69px] text-[28px] md:text-[48px]"
              index={0}
            />
            <InputOTPSlot
              className="!rounded-[12px] h-[45px] w-[40px] md:h-[80px] md:w-[69px] text-[28px] md:text-[48px]"
              index={1}
            />
            <InputOTPSlot
              className="!rounded-[12px] h-[45px] w-[40px] md:h-[80px] md:w-[69px] text-[28px] md:text-[48px]"
              index={2}
            />
            <InputOTPSlot
              className="!rounded-[12px] h-[45px] w-[40px] md:h-[80px] md:w-[69px] text-[28px] md:text-[48px]"
              index={3}
            />
            <InputOTPSlot
              className="!rounded-[12px] h-[45px] w-[40px] md:h-[80px] md:w-[69px] text-[28px] md:text-[48px]"
              index={4}
            />
            <InputOTPSlot
              className="!rounded-[12px] h-[45px] w-[40px] md:h-[80px] md:w-[69px] text-[28px] md:text-[48px]"
              index={5}
            />
          </InputOTPGroup>
        </InputOTP>

        <AlertDialogFooter className="border-none bg-white">
          <div className="mx-auto w-full flex flex-col items-center">
            <AlertDialogAction
              type="button"
              className="w-full !text-button !bg-[#FA7275] h-[50px] !rounded-[41px] cursor-pointer"
              onClick={handleSubmit}
            >
              Submit
              {isLoading && (
                <Image src="/loader.svg" width={16} height={16} alt="loader" />
              )}
            </AlertDialogAction>
            <div className="mt-[20px] body-2">
              Didn’t get a code?{" "}
              <Button
                className="text-brand cursor-pointer px-0"
                variant="link"
                onClick={handleResendOtp}
              >
                Click to resend.
              </Button>
            </div>
          </div>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};

export default OtpModal;
