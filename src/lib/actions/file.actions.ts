/* eslint-disable @typescript-eslint/no-explicit-any */
"use server";

import { InputFile } from "node-appwrite/file";
import { createAdminClient } from "../appwrite";
import { appwriteConfig } from "../appwrite/config";
import { ID, Query } from "node-appwrite";
import { constructFileUrl, getFileType } from "../utils";
import { revalidatePath } from "next/cache";
import { getCurrentUser } from "./user.actions";

export const uploadFile = async ({
  file,
  ownerId,
  accountId,
  path,
}: UploadFileProps) => {
  const { storage, databases } = await createAdminClient();

  try {
    const inputFile = InputFile.fromBuffer(file, file.name);

    const bucketFile = await storage.createFile({
      bucketId: appwriteConfig.bucketId,
      fileId: ID.unique(),
      file: inputFile,
    });

    const fileDocument = {
      type: getFileType(bucketFile.name).type,
      name: bucketFile.name,
      url: constructFileUrl(bucketFile.$id),
      extension: getFileType(bucketFile.name).extension,
      size: bucketFile.sizeOriginal,
      owner: ownerId,
      accountId,
      users: [],
      bucketFileId: bucketFile.$id,
    };

    const newFile = await databases
      .createRow({
        databaseId: appwriteConfig.databaseId,
        tableId: appwriteConfig.filesTable,
        rowId: ID.unique(),
        data: fileDocument,
      })
      .catch(async (error: unknown) => {
        await storage.deleteFile({
          bucketId: appwriteConfig.bucketId,
          fileId: bucketFile.$id,
        });
        console.log(error);
      });
    revalidatePath(path);
    return JSON.parse(JSON.stringify(newFile));
  } catch (error) {
    console.log(error);
  }
};

const createQueries = (
  currentUser: any,
  types: string[],
  searchText: string,
  sort: string,
  limit?: number,
) => {
  const queries = [
    Query.or([
      Query.equal("owner", [currentUser.$id]),
      Query.contains("users", [currentUser.email]),
    ]),
    Query.select(["*", "owner.*"]),
  ];

  if (types.length > 0) queries.push(Query.equal("type", types));
  if (searchText) queries.push(Query.contains("name", searchText));
  if (limit) queries.push(Query.limit(limit));

  const [sortBy, orderBy] = sort.split("-");
  queries.push(
    orderBy === "asc" ? Query.orderAsc(sortBy) : Query.orderDesc(sortBy),
  );

  return queries;
};

export const getFiles = async ({
  types = [],
  searchText = "",
  sort = "$createdAt-desc",
  limit,
}: {
  types?: FileType[];
  searchText?: string;
  sort?: string;
  limit?: number;
}) => {
  const { databases } = await createAdminClient();
  try {
    const currentUser = await getCurrentUser();

    if (!currentUser) throw new Error("User not found");
    const queries = createQueries(currentUser, types, searchText, sort, limit);
    const files = await databases.listRows({
      databaseId: appwriteConfig.databaseId,
      tableId: appwriteConfig.filesTable,
      queries,
    });

    return JSON.parse(JSON.stringify(files));
  } catch (error) {
    console.log(error);
  }
};

export const renameFile = async ({ fileId, name, extension, path }: any) => {
  const { databases } = await createAdminClient();
  try {
    const newName = `${name}.${extension}`;
    const updatedFile = await databases.updateRow({
      databaseId: appwriteConfig.databaseId,
      tableId: appwriteConfig.filesTable,
      rowId: fileId,
      data: {
        name: newName,
      },
    });
    revalidatePath(path);
    return JSON.parse(JSON.stringify(updatedFile));
  } catch (error) {
    console.log(error);
  }
};

export const updateFileUsers = async ({ fileId, emails, path }: any) => {
  const { databases } = await createAdminClient();
  try {
    const updatedFile = await databases.updateRow({
      databaseId: appwriteConfig.databaseId,
      tableId: appwriteConfig.filesTable,
      rowId: fileId,
      data: {
        users: emails,
      },
    });
    revalidatePath(path);
    return JSON.parse(JSON.stringify(updatedFile));
  } catch (error) {
    console.log(error);
  }
};

export const deleteFile = async ({ fileId, bucketFileId, path }: any) => {
  const { databases, storage } = await createAdminClient();
  try {
    const deletedFile = await databases.deleteRow({
      databaseId: appwriteConfig.databaseId,
      tableId: appwriteConfig.filesTable,
      rowId: fileId,
    });

    if (deletedFile) {
      await storage.deleteFile({
        bucketId: appwriteConfig.bucketId,
        fileId: bucketFileId,
      });
    }

    revalidatePath(path);
    return JSON.parse(JSON.stringify({ status: "success" }));
  } catch (error) {
    console.log(error);
  }
};
