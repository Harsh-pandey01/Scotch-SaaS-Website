import React from "react";
import Banner from "../HomePage/Banner";
import Footer from "../../component/Footer";

function Hero() {
  return (
    <div className="container flex flex-col items-center text-center  mx-auto pt-40">
      <div className="flex  gap-2">
        <img
          src="https://scotchpos.com/_next/image/?url=https%3A%2F%2Fscotchcms.wpenginepowered.com%2Fwp-content%2Fuploads%2F2025%2F05%2FFrame-1948763142.svg&w=32&q=75&dpl=dpl_4mKfaHHn3HMGzQ821boG95o3vtaE"
          alt=""
        />
        <h1 className="font-syne">Pricing</h1>
      </div>
      <h1 className="text-4xl font-semibold font-syne py-10 tracking-tight">
        Custom plans created for <br /> every store type.
      </h1>
      <p className="font-syne tracking-tight">
        When it comes to saving your business money, <br /> that’s always part
        of the plan.
      </p>

      <div className="grid grid-cols-3 px-50 mt-20">
        <div className="flex items-start gap-1 px-4">
          <img
            src="https://scotchpos.com/_next/image/?url=https%3A%2F%2Fscotchcms.wpenginepowered.com%2Fwp-content%2Fuploads%2F2025%2F05%2Fcredit-card-icon.svg&w=32&q=75&dpl=dpl_4mKfaHHn3HMGzQ821boG95o3vtaE"
            alt="img"
          />
          <p className=" font-syne ">
            All plans require the use of{" "}
            <span className="text-orange">Scotch Card Processing</span>
          </p>
        </div>
        <div className="flex items-start gap-4 px-4">
          <img
            src="https://scotchpos.com/_next/image/?url=https%3A%2F%2Fscotchcms.wpenginepowered.com%2Fwp-content%2Fuploads%2F2025%2F04%2Farrow-graph-icon-white.svg&w=32&q=75&dpl=dpl_4mKfaHHn3HMGzQ821boG95o3vtaE"
            alt="img"
          />
          <p className=" font-syne ">
            We will beat or match
            <span className="text-orange"> your current rates</span>
          </p>
        </div>
        <div className="flex items-start gap-4 px-4">
          <img
            src="https://scotchpos.com/_next/image/?url=https%3A%2F%2Fscotchcms.wpenginepowered.com%2Fwp-content%2Fuploads%2F2025%2F05%2Fcredit-card-icon.svg&w=32&q=75&dpl=dpl_4mKfaHHn3HMGzQ821boG95o3vtaE"
            alt="img"
          />
          <p className="font-syne ">
            All plans require the use of{" "}
            <span className="text-orange">Scotch Card Processing</span>
          </p>
        </div>
      </div>

      <div className="bg-neutral-800 h-[1px] w-full max-w-150 mt-20"></div>

      <div className="py-10 flex items-center gap-50 justify-between">
        <h1 className="text-2xl font-syne tracking-tight font-semibold">
          Always included at no extra cost
        </h1>

        <div className="grid grid-cols-2 gap-10">
          <div className="flex items-center gap-5">
            <img
              src="https://scotchpos.com/_next/image/?url=https%3A%2F%2Fscotchcms.wpenginepowered.com%2Fwp-content%2Fuploads%2F2025%2F05%2Ftickbg.svg&w=16&q=75&dpl=dpl_4mKfaHHn3HMGzQ821boG95o3vtaE"
              alt=""
            />
            <p>On-site Installation</p>
          </div>
          <div className="flex items-center gap-5">
            <img
              src="https://scotchpos.com/_next/image/?url=https%3A%2F%2Fscotchcms.wpenginepowered.com%2Fwp-content%2Fuploads%2F2025%2F05%2Ftickbg.svg&w=16&q=75&dpl=dpl_4mKfaHHn3HMGzQ821boG95o3vtaE"
              alt=""
            />
            <p>On-site Installation</p>
          </div>
          <div className="flex items-center gap-5">
            <img
              src="https://scotchpos.com/_next/image/?url=https%3A%2F%2Fscotchcms.wpenginepowered.com%2Fwp-content%2Fuploads%2F2025%2F05%2Ftickbg.svg&w=16&q=75&dpl=dpl_4mKfaHHn3HMGzQ821boG95o3vtaE"
              alt=""
            />
            <p>On-site Installation</p>
          </div>
          <div className="flex items-center gap-5">
            <img
              src="https://scotchpos.com/_next/image/?url=https%3A%2F%2Fscotchcms.wpenginepowered.com%2Fwp-content%2Fuploads%2F2025%2F05%2Ftickbg.svg&w=16&q=75&dpl=dpl_4mKfaHHn3HMGzQ821boG95o3vtaE"
              alt=""
            />
            <p>On-site Installation</p>
          </div>
          <div className="flex items-center gap-5">
            <img
              src="https://scotchpos.com/_next/image/?url=https%3A%2F%2Fscotchcms.wpenginepowered.com%2Fwp-content%2Fuploads%2F2025%2F05%2Ftickbg.svg&w=16&q=75&dpl=dpl_4mKfaHHn3HMGzQ821boG95o3vtaE"
              alt=""
            />
            <p>On-site Installation</p>
          </div>
          <div className="flex items-center gap-5">
            <img
              src="https://scotchpos.com/_next/image/?url=https%3A%2F%2Fscotchcms.wpenginepowered.com%2Fwp-content%2Fuploads%2F2025%2F05%2Ftickbg.svg&w=16&q=75&dpl=dpl_4mKfaHHn3HMGzQ821boG95o3vtaE"
              alt=""
            />
            <p>On-site Installation</p>
          </div>
        </div>
      </div>

      <div className="bg-neutral-800 h-[1px] w-full max-w-150 mt-5 mb-20"></div>

      <Banner />
      <Footer />
    </div>
  );
}

export default Hero;
