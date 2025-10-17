"use client";
import Link from "next/link";
import React from "react";
import { RxCross2 } from "react-icons/rx";
const CrossBtn = () => {
  const reset = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.currentTarget.form?.reset();
  };
  return (
    <button onClick={reset}>
      <Link
        href={"/"}
        className="w-[50px] h-[50px] bg-black text text-white flex justify-center items-center rounded-full "
      >
        <RxCross2 size={30} />
      </Link>
    </button>
  );
};

export default CrossBtn;
