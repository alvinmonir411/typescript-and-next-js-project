import React from "react";
import SearchForm from "../Components/SearchForm";
const HeroBanner = ({ query }) => {
  return (
    <div>
      {" "}
      <div className="heroContainer flex flex-col justify-center items-center gap-5">
        <div className="flex justify-center items-center  flex-col gap-5">
          <h1 className="bg-black rounded-xl p-5 text-2xl md:text-4xl lg:text-5xl text-center text-white font-bold md:max-w-4xl mx-auto">
            PITCH YOUR STARTUP <br /> CONNECTS WITH ENTREPRENEURS
          </h1>
          <p className="text-sm md:text-xl text-white text-center">
            Submit Ideas, vote on pitches, get noticed in virtual competitions
          </p>
          <SearchForm query={query} />
        </div>
      </div>
    </div>
  );
};

export default HeroBanner;
