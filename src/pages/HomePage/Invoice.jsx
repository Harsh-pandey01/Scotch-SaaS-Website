import React from "react";

function Invoice() {
  return (
    <div className="min-h-screen overflow-hidden relative flex items-center justify-center  w-full">
      <div className="max-w-full w-150 flex items-start flex-col gap-7">
        <div className="flex items-center gap-2">
          <div className="h-3 w-3 bg-orange rounded-full"></div>
          <p className="font-syne">The old way</p>
        </div>
        <h1 className="text-4xl text-clip text-transparent bg-clip-text bg-[linear-gradient(to_top_right,var(--color-neutral-500),white)] font-syne font-semibold">
          For decades, liquor retailers have been forced to choose between 90s
          technology or tools built for restaurants.
        </h1>
        <h1 className="text-4xl font-syne font-semibold text-transparent bg-clip-text bg-[linear-gradient(to_top_right,var(--color-neutral-400)_50%,var(--color-orange))]">
          We finally built the system liquor stores deserve.
        </h1>
      </div>
      {/* invoices */}
      <img
        className="absolute h-55 rotate-10 -left-5 -top-10"
        src="0.avif"
        alt=""
      />
      <img className="absolute -left-20 w-70 top-50" src="1.avif" alt="" />
      <img
        className="absolute -left-5 -rotate-10 bottom-10 w-50"
        src="2.avif"
        alt=""
      />
      <img className="absolute h-full -right-10" src="3.avif" alt="" />
    </div>
  );
}

export default Invoice;
