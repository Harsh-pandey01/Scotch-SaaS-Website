import { IoIosArrowRoundForward } from "react-icons/io";

export default function Inventry() {
  return (
    <div className="container mx-auto pb-2">
      <div className="w-full h-[1px] bg-neutral-800  "></div>
      <div className="w-full flex items-center justify-between py-10">
        <p className="text-neutral-500 font-inter">
          {" "}
          Designed with support from{" "}
          <span className="text-white font-syne">top retailers</span>
        </p>
        <div className="flex items-center gap-10">
          <img src="Logo-Applejacks.svg" alt="" />
          <img src="Logo-Bevvys.svg" alt="" />
          <img src="Logo-Greens.svg" alt="" />
          <img src="Logo-Mollys.svg" alt="" />
        </div>
      </div>

      <div className="mt-30">
        <div className="flex items-center gap-3">
          <img src="frame.svg" alt="frame-logo" />
          <p className="font-inter text-sm">Back Office</p>
        </div>
        <div className="py-5 grid-cols-2 grid">
          <div>
            <h1 className="text-4xl font-syne font-semibold tracking-tight leading-tight">
              Simplify inventory, ordering, and analytics
            </h1>
            <button className="flex group cursor-pointer items-center gap-2 text-orange mt-5">
              Find out more
              <span className="flex items-center relative top-[2px] justify-center text-xl group-hover:translate-x-1 transition duration-200">
                <IoIosArrowRoundForward />
              </span>
            </button>
          </div>
          <div className="flex items-center  justify-between gap-10">
            <div className="flex items-start px-5 flex-col gap-2">
              <img
                className="h-8"
                src="https://scotchpos.com/_next/image/?url=https%3A%2F%2Fscotchcms.wpenginepowered.com%2Fwp-content%2Fuploads%2F2025%2F04%2FFrame-1948762946.svg&w=64&q=75&dpl=dpl_4mKfaHHn3HMGzQ821boG95o3vtaE"
                alt=""
              />
              <p className=" font-inter text-neutral-500">
                <span className=" text-orange">Optimize</span> stock and margins
              </p>
            </div>
            <div className="flex items-start px-5 flex-col gap-2">
              <img
                className="h-8"
                src="https://scotchpos.com/_next/image/?url=https%3A%2F%2Fscotchcms.wpenginepowered.com%2Fwp-content%2Fuploads%2F2025%2F04%2FIcon.svg&w=64&q=75&dpl=dpl_4mKfaHHn3HMGzQ821boG95o3vtaE"
                alt=""
              />
              <p className=" font-inter text-neutral-500">
                <span className=" text-orange">Automatically </span> read
                invoices
              </p>
            </div>
            <div className="flex items-start px-5 flex-col gap-2">
              <img
                className="h-8"
                src="https://scotchpos.com/_next/image/?url=https%3A%2F%2Fscotchcms.wpenginepowered.com%2Fwp-content%2Fuploads%2F2025%2F04%2FIcon-1.svg&w=64&q=75&dpl=dpl_4mKfaHHn3HMGzQ821boG95o3vtaE"
                alt=""
              />
              <p className=" font-inter text-neutral-500">
                <span className=" text-orange">Access</span> real-time
                dashboards
              </p>
            </div>
          </div>
        </div>
        <div className="py-5 w-full ">
          <div className="grid gap-10 grid-cols-[2fr_1fr]">
            <div className="bg-neutral-800/50 rounded-xl overflow-hidden">
              <div>
                <div className=" relative p-2.5 border border-white/30 rounded-xl -bottom-20 -right-20 animate-slide ">
                  <img
                    className="brightness-75"
                    src="MAST-Order.avif"
                    alt="image"
                  />
                </div>
              </div>
            </div>
            <div className="rounded-xl overflow-hidden ">
              <img
                src="photo.avif"
                alt=""
                className="brightness-75 hover:brightness-100 transition ease-in duration-150"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
