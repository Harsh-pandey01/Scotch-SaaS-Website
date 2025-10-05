import React from "react";
import { IoIosArrowRoundForward } from "react-icons/io";

function Payment() {
  return (
    <div className="container mx-auto py-25">
      <div className="flex flex-col items-center">
        <div className="flex items-center gap-2.5">
          <img
            src="https://scotchpos.com/_next/image/?url=https%3A%2F%2Fscotchcms.wpenginepowered.com%2Fwp-content%2Fuploads%2F2025%2F04%2Fcash-icon.svg&w=48&q=75&dpl=dpl_4mKfaHHn3HMGzQ821boG95o3vtaE"
            alt=""
          />
          <p className="font-inter">POS & Payments</p>
        </div>
        <h1 className="text-3xl font-semibold font-syne text-center mt-7 tracking-tight leading-tight">
          Process transactions <br /> faster with the lowest <br /> fees
          guaranteed
        </h1>
        <button className="flex group cursor-pointer items-center gap-2 text-orange mt-5">
          Find out more
          <span className="flex items-center relative top-[2px] justify-center text-xl group-hover:translate-x-1 transition duration-200">
            <IoIosArrowRoundForward />
          </span>
        </button>
      </div>

      <video
        className="mt-10"
        src="payment-video.mp4"
        autoPlay
        loop
        muted
        playsInline
      />
      <div className="flex items-center justify-center gap-12">
        <div className="flex items-center mt-10 justify-between gap-10">
          <div className="flex items-center px-5 gap-2">
            <img
              className="h-8"
              src="https://scotchpos.com/_next/image/?url=https%3A%2F%2Fscotchcms.wpenginepowered.com%2Fwp-content%2Fuploads%2F2025%2F04%2FFrame-1948762946.svg&w=64&q=75&dpl=dpl_4mKfaHHn3HMGzQ821boG95o3vtaE"
              alt=""
            />
            <p className=" font-inter text-[14px] text-neutral-500">
              <span className=" text-orange">Optimize</span> stock and margins
            </p>
          </div>
          <div className="flex items-center  px-5 gap-2">
            <img
              className="h-8"
              src="https://scotchpos.com/_next/image/?url=https%3A%2F%2Fscotchcms.wpenginepowered.com%2Fwp-content%2Fuploads%2F2025%2F04%2FIcon.svg&w=64&q=75&dpl=dpl_4mKfaHHn3HMGzQ821boG95o3vtaE"
              alt=""
            />
            <p className=" font-inter text-[14px] text-neutral-500">
              <span className=" text-orange">Automatically </span> read invoices
            </p>
          </div>
          <div className="flex items-center px-5  gap-2">
            <img
              className="h-8"
              src="https://scotchpos.com/_next/image/?url=https%3A%2F%2Fscotchcms.wpenginepowered.com%2Fwp-content%2Fuploads%2F2025%2F04%2FIcon-1.svg&w=64&q=75&dpl=dpl_4mKfaHHn3HMGzQ821boG95o3vtaE"
              alt=""
            />
            <p className=" font-inter text-[14px] text-neutral-500">
              <span className=" text-orange">Access</span> real-time dashboards
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Payment;
