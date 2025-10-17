import SearchForm from "../Components/SearchForm";

export default async function Home({
  searchParams,
}: {
  searchParams?: { query: string };
}) {
  const query = (await searchParams?.query) || "";
  console.log(query);
  return (
    <>
      <section className="heroContainer flex flex-col justify-center items-center gap-5 ">
        <div className="flex justify-between items-center flex-col gap-5">
          <h1 className=" bg-black rounded-xl p-5 text-2xl md:text-4xl lg:text-5xl text-center text-white font-bold  md:max-w-4xl mx-auto  ">
            PITCH YOUR STARTUP <br /> CONNECTS WITH ENTERPRUNERS
          </h1>
          <p className="text-sm md:text-xl text-white text-center">
            Submite Idias ,vote on pieaches, get notices in vertual Components
          </p>
          <div className="">
            <SearchForm query={query} />
          </div>
        </div>
      </section>
      <section className="mt-5">
        <div className="text-xl md:text-2xl lg:text-4xl font-bold">
          {query ? (
            <>
              All StartUps for <span className="text-primary">{query}</span>
            </>
          ) : (
            "All StartUps"
          )}
        </div>
      </section>
    </>
  );
}
