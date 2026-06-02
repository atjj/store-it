"use client";

import * as z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

import { Controller, useForm } from "react-hook-form";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";

import Link from "next/link";
import Image from "next/image";
import { createAccount, signInUser } from "@/lib/actions/user.actions";
import { useState } from "react";
import OtpModal from "./otp-modal";

const authFormSchema = (type: "sign-in" | "sign-up") => {
  return z.object({
    email: z.email("Incorrect email"),
    fullname:
      type === "sign-up"
        ? z
            .string()
            .min(5, "Full name must be at least 5 characters.")
            .max(50, "Full name must be at most 50 characters.")
        : z.string().optional(),
  });
};

function AuthForm({ type }: { type: "sign-in" | "sign-up" }) {
  const [accountId, setAccountId] = useState(null);
  const [isLoading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const formSchema = authFormSchema(type);
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
      fullname: "",
    },
  });

  async function onSubmit(data: z.infer<typeof formSchema>) {
    setLoading(true);
    setError("");
    try {
      const user =
        type === "sign-up"
          ? await createAccount({
              fullName: data.fullname || "",
              email: data.email,
            })
          : await signInUser({ email: data.email });
      setAccountId(user.accountId);
      console.log(user);
    } catch (error) {
      console.log(error);
      setError("Error");
    } finally {
      setLoading(false);
    }
  }

  const title = type === "sign-in" ? "Sign In" : "Sign up";

  return (
    <>
      <form id="auth-form" onSubmit={form.handleSubmit(onSubmit)}>
        <h1 className="heading-1 text-slate-blue-gray mb-[36px] text-center md:text-start">
          {title}
        </h1>

        <FieldGroup className="space-y-8">
          <Controller
            name="email"
            control={form.control}
            render={({ field, fieldState }) => (
              <div className="space-y-[6px]">
                <Field className="gap-0 shadow-custom p-4  rounded-[12px]">
                  <FieldLabel className="body-2" htmlFor="auth-form-email">
                    Email
                  </FieldLabel>
                  <Input
                    {...field}
                    id="auth-form-email"
                    className="border-0 px-0 py-0 focus-visible:ring-0 text-dusty-blue-gray placeholder:text-dusty-blue-gray"
                    placeholder="Enter your email"
                    autoComplete="off"
                  />
                </Field>
                {fieldState.invalid && (
                  <FieldError className="pl-4" errors={[fieldState.error]} />
                )}
              </div>
            )}
          />
          {type === "sign-up" && (
            <Controller
              name="fullname"
              control={form.control}
              render={({ field, fieldState }) => (
                <div className="space-y-[6px]">
                  <Field className="gap-0 shadow-custom p-4 rounded-[12px]">
                    <FieldLabel className="body-2" htmlFor="auth-form-fullname">
                      Full name
                    </FieldLabel>
                    <Input
                      {...field}
                      id="auth-form-fullname"
                      className="border-0 px-0 py-0 focus-visible:ring-0 text-dusty-blue-gray placeholder:text-dusty-blue-gray"
                      placeholder="Enter your full name"
                      autoComplete="off"
                    />
                  </Field>
                  {fieldState.invalid && (
                    <FieldError className="pl-4" errors={[fieldState.error]} />
                  )}
                </div>
              )}
            />
          )}
          <Field>
            <Button className="cursor-pointer text-button text-white bg-brand h-[66px] rounded-[41px]">
              {type === "sign-in" ? "Sign in" : "Sign up"}
              {isLoading && (
                <Image src="/loader.svg" width={24} height={24} alt="loading" />
              )}
            </Button>
          </Field>
        </FieldGroup>
        {error && <p className="mt-5 body-2 text-center text-error">{error}</p>}
        <p className="body-2 mt-[36px] text-center">
          {type === "sign-in" ? (
            <>
              Don&apos;t have an account?{" "}
              <Link className="text-brand" href="/sign-up">
                Create Account
              </Link>
            </>
          ) : (
            <>
              Already have an account?{" "}
              <Link className="text-brand" href="/sign-in">
                Login
              </Link>
            </>
          )}
        </p>
      </form>
      {accountId && (
        <OtpModal email={form.getValues("email")} accountId={accountId} />
      )}
    </>
  );
}

export default AuthForm;
