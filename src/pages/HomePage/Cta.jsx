export default function Cta() {
  return (
    <>
      <div className="container py-30 mx-auto flex items-center gap-15 justify-between">
        <div className="max-w-100">
          <div className="flex items-center gap-2.5">
            <div className="h-3 w-3 bg-orange rounded-full"></div>
            <h1 className="font-syne">The new way</h1>
          </div>
          <h1 className="text-3xl my-5 font-syne font-semibold">
            Scotch is the smart, liquor-specific operating system you’ve been
            waiting for.
          </h1>
          <div className="mt-20 flex flex-col gap-10">
            <div>
              <div className="flex items-center gap-3">
                <img
                  src="https://scotchpos.com/_next/image/?url=https%3A%2F%2Fscotchcms.wpenginepowered.com%2Fwp-content%2Fuploads%2F2025%2F04%2FFrame-1948763093.svg&w=48&q=75&dpl=dpl_4mKfaHHn3HMGzQ821boG95o3vtaE"
                  alt=""
                />
                <p className=" font-syne font-semibold">
                  Net changes, not manual chores{" "}
                </p>
              </div>
              <p className="mt-2.5 font-syne tracking-tight ">
                Spend 20% less time on the stuff you hate with smart, automated
                workflows.
              </p>
            </div>
            <div>
              <div className="flex items-center gap-3">
                <img
                  src="https://scotchpos.com/_next/image/?url=https%3A%2F%2Fscotchcms.wpenginepowered.com%2Fwp-content%2Fuploads%2F2025%2F04%2FFrame-1948763093-1.svg&w=48&q=75&dpl=dpl_4mKfaHHn3HMGzQ821boG95o3vtaE"
                  alt=""
                />
                <p className=" font-syne font-semibold">
                  Total control, from anywhere
                </p>
              </div>
              <p className="mt-2.5 font-syne tracking-tight ">
                Run your business from anywhere with one platform for
                everything.
              </p>
            </div>
            <div>
              <div className="flex items-center gap-3">
                <img
                  src="https://scotchpos.com/_next/image/?url=https%3A%2F%2Fscotchcms.wpenginepowered.com%2Fwp-content%2Fuploads%2F2025%2F04%2FFrame-1948763093-2.svg&w=48&q=75&dpl=dpl_4mKfaHHn3HMGzQ821boG95o3vtaE"
                  alt=""
                />
                <p className=" font-syne font-semibold">
                  AI-powered for profitability
                </p>
              </div>
              <p className="mt-2.5 font-syne tracking-tight ">
                Boost margins with AI-driven insights that power smarter
                decisions.
              </p>
            </div>
          </div>
        </div>
        <div className="flex-1 border-[1px] border-dashed border-orange/50 p-1">
          <img
            src="https://scotchpos.com/_next/image/?url=https%3A%2F%2Fscotchcms.wpenginepowered.com%2Fwp-content%2Fuploads%2F2025%2F05%2Fnew-way-visual.png&w=1920&q=75&dpl=dpl_4mKfaHHn3HMGzQ821boG95o3vtaE"
            alt=""
          />
        </div>
      </div>
      <div className="py-20 max-w-150 mx-auto text-center">
        <div className="h-[1px] bg-neutral-700 w-full"></div>
        <h1 className="mt-5 text-xl tracking-tight leading-tight font-inter">
          “Scotch has completely transformed how we run our store—smarter
          inventory, faster checkouts, and no more compliance headaches!”
        </h1>
      </div>
    </>
  );
}
