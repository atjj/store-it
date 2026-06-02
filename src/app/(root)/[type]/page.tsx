const Page = async ({ params }: { params: Promise<{ type: string }> }) => {
  const { type } = await params;

  return (
    <>
      <h1 className="heading-1 text-brand-100">{type}</h1>
    </>
  );
};

export default Page;
