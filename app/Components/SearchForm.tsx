import Form from "next/form";

import CrossBtn from "./CrossBtn";
import SearchButton from "./SearchButton";

export default function Page({ query }: any) {
  return (
    <div className="flex justify-center  items-center gap-3">
      <Form className="flex gap-3 w-full relative" action="/">
        <input name="query"  defaultValue={query} className="Search-Form  " />
        {query && <CrossBtn />}
        <SearchButton />
      </Form>
      <div className=""></div>
    </div>
  );
}
