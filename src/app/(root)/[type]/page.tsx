/* eslint-disable @typescript-eslint/no-explicit-any */
import Card from "@/components/card";
import Sort from "@/components/sort";
import { getFiles } from "@/lib/actions/file.actions";
import { getFileTypesParams } from "@/lib/utils";

const Page = async ({
  params,
  searchParams,
}: {
  params: Promise<{ type: string }>;
  searchParams: Promise<{ searchText: string; sort: string; limit: number }>;
}) => {
  const { type } = await params;
  const { searchText, sort, limit } = await searchParams;
  const types = getFileTypesParams(type) as FileType[];

  const files = await getFiles({ types, searchText, sort, limit });
  console.log("files: ", files);

  return (
    <>
      <h1 className="heading-1 capitalize">{type}</h1>
      <div className="flex flex-col md:flex-row justify-between mt-[10px]">
        <p className="body-1">
          Total: <span className="heading-5">12GB</span>
        </p>
        <div className="flex gap-[10px] mt-3 items-center">
          <p className="text-dusty-blue-gray body-2">Sort by: </p>
          <Sort />
        </div>
      </div>
      {files.total > 0 ? (
        <section className="mt-[46px] grid w-full gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {files.rows.map((file: any) => (
            <Card key={file.$id} file={file} />
          ))}
        </section>
      ) : (
        <p className="text-center mt-15">Not file uploaded</p>
      )}
    </>
  );
};

export default Page;
