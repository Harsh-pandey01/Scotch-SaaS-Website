import React from "react";

export default function Footer() {
  return (
    <div className="container mx-auto pt-30 flex items-center flex-col gap-2">
      <div className="w-full h-[1px] bg-neutral-700"></div>

      <div className="text-5xl relative font-oswald mt-10">
        <p className="z-2 relative">SCOTCH</p>
        <div>
          <img
            className="h-30 relative rotate-15 z-0 left-5 -top-20"
            src="bottle.png"
            alt=""
          />
        </div>
      </div>
    </div>
  );
}
