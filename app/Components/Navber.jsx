import { auth, signOut, signIn } from "@/auth";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const Navber = async () => {
  const session = await auth();
  console.log(session);
  return (
    <div className=" text-black bg-white shadow-md  border-b border-primary sticky top-0">
      <header className="flex justify-between items-center ">
        {/* for logo */}
        <div>
          <Link href={"/"}>
            <Image src="/logo.png" width={80} height={30} alt="logo" priority />
          </Link>
        </div>
        {/* for navlink */}
        <div>
          {session && session?.user ? (
            <div className="flex justify-center gap-5 items-center">
              <Link href="/">Home</Link>
              <Link href={"/creatPost"}>Creat Post</Link>
              <Link href={`/user/${session?.id}`} className="text-primary">
                {session.user.name}
              </Link>
              <form
                action={async () => {
                  "use server";
                  await signOut({ redirectTo: "/" });
                }}
              >
                <button type="submit" className="cta ">
                  Logout
                </button>
              </form>
            </div>
          ) : (
            <div>
              <form
                action={async () => {
                  "use server";
                  await signIn("github");
                }}
              >
                <button type="submit" className="cta">
                  Login
                </button>
              </form>
            </div>
          )}
        </div>
      </header>
    </div>
  );
};

export default Navber;
