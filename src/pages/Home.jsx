export default function Home() {
  return (
    <div
      style={{
        backgroundImage: "url(home-left.avif), url(home-right.avif)",
        backgroundPosition: "left bottom, right bottom", // LEFT and RIGHT placement
        backgroundRepeat: "no-repeat, no-repeat", // No repeat for both
        backgroundSize: "50% auto, 50% auto", // Each image takes 50% width
      }}
      className="min-h-screen w-full text-center items-center flex flex-col pt-35"
    >
      <div className="text-[12px] text-neutral-400 px-5 py-1 font-inter rounded-full bg-neutral-800 w-fit mx-auto">
        Introducing scotch
      </div>

      <h1 className="text-6xl my-8 tracking-tight font-bold font-inter text-transparent bg-clip-text bg-[linear-gradient(to_top_right,var(--color-neutral-500),white)]">
        The system that knows <br /> liquor like you do.
      </h1>
      <p className=" tracking-tight font-syne">
        Far from just another POS, Scotch is the all-in-one operating <br />{" "}
        system designed exclusively for liquor retailers.
      </p>

      <div className="flex gap-5 mt-8">
        <button className="text-sm cursor-pointer font-inter px-7 py-2 bg-orange rounded-full">
          Book a demo
        </button>
        <button className="text-sm cursor-pointer font-inter px-5 py-2  bg-white/2 rounded-full">
          Pricing
        </button>
      </div>

      <div className="w-200 mt-20 p-3 rounded-xl  border border-neutral-500">
        <img
          className="h-full w-full"
          src="https://scotchpos.com/_next/image/?url=https%3A%2F%2Fscotchcms.wpenginepowered.com%2Fwp-content%2Fuploads%2F2025%2F04%2FMAST-Order.png&w=1920&q=75&dpl=dpl_4mKfaHHn3HMGzQ821boG95o3vtaE"
          alt=""
        />
      </div>
    </div>
  );
}
