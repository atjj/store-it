export const appwriteConfig = {
  endpointUrl: process.env.NEXT_PUBLIC_APPWRITE_ENDPOINT!,
  projectId: process.env.NEXT_PUBLIC_APPWRITE_PROJECT_ID!,
  projectName: process.env.NEXT_PUBLIC_APPWRITE_PROJECT_NAME!,
  databaseId: process.env.NEXT_PUBLIC_APPWRITE_DATABASE_ID!,
  usersTable: process.env.NEXT_PUBLIC_APPWRITE_USERS_TABEL!,
  filesTable: process.env.NEXT_PUBLIC_APPWRITE_FILES_TABEL!,
  bucketId: process.env.NEXT_PUBLIC_APPWRITE_BUCKET_ID!,
  secretKey: process.env.NEXT_APPWRITE_KEY!,
};
