"use server";

import { ID, Query } from "node-appwrite";
import { createAdminClient, createSessionClient } from "../appwrite";
import { appwriteConfig } from "../appwrite/config";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

const getUserByEmail = async (email: string) => {
  const { databases } = await createAdminClient();

  const result = await databases.listRows({
    databaseId: appwriteConfig.databaseId,
    tableId: appwriteConfig.usersTable,
    queries: [Query.equal("email", email)],
  });

  return result.total > 0 ? result.rows[0] : null;
};

export const getCurrentUser = async () => {
  try {
    const { databases, account } = await createSessionClient();

    const result = await account.get();
    const user = await databases.listRows({
      databaseId: appwriteConfig.databaseId,
      tableId: appwriteConfig.usersTable,
      queries: [Query.equal("accountId", result.$id)],
    });

    if (user.total <= 0) return null;

    return JSON.parse(JSON.stringify(user.rows[0]));
  } catch (error) {
    console.error(error);
  }
};

export const sendEmailOTP = async ({ email }: { email: string }) => {
  const { account } = await createAdminClient();

  try {
    const session = await account.createEmailToken({
      userId: ID.unique(),
      email,
    });
    return session.userId;
  } catch (error) {
    console.log(error);
  }
};

export const createAccount = async ({
  fullName,
  email,
}: {
  fullName: string | undefined;
  email: string;
}) => {
  const existingUser = await getUserByEmail(email);
  const accountId = await sendEmailOTP({ email });
  if (!accountId) throw new Error("Failed to send an OTP");
  if (!existingUser) {
    const { databases } = await createAdminClient();

    await databases.createRow({
      databaseId: appwriteConfig.databaseId,
      tableId: appwriteConfig.usersTable,
      rowId: ID.unique(),
      data: {
        fullName,
        email,
        avatar: "https://cdn-icons-png.flaticon.com/512/6858/6858504.png",
        accountId,
      },
    });
  }
  return JSON.parse(
    JSON.stringify({
      accountId,
    }),
  );
};

export const verifySecret = async ({
  accountId,
  password,
}: {
  accountId: string;
  password: string;
}) => {
  try {
    const { account } = await createAdminClient();
    const session = await account.createSession({
      userId: accountId,
      secret: password,
    });
    (await cookies()).set("appwrite-session", session.secret, {
      path: "/",
      httpOnly: true,
      sameSite: "strict",
      secure: true,
    });

    return JSON.parse(
      JSON.stringify({
        sessionId: session.$id,
      }),
    );
  } catch (error) {
    console.log(error);
  }
};

export const signOutUser = async () => {
  const { account } = await createSessionClient();
  try {
    await account.deleteSession({
      sessionId: "current",
    });
    (await cookies()).delete("appwrite-session");
  } catch (error) {
    console.log(error);
  } finally {
    redirect("/sign-in");
  }
};

export const signInUser = async ({ email }: { email: string }) => {
  try {
    const existingUser = await getUserByEmail(email);
    if (existingUser) {
      await sendEmailOTP({ email });
      return JSON.parse(JSON.stringify({ accountId: existingUser.accountId }));
    }

    return JSON.parse(
      JSON.stringify({ accountId: null, error: "User not found" }),
    );
  } catch (error) {
    console.log(error);
  }
};
