import { useState } from "react";

export default function Hero() {
  const tabConfigs = [
    {
      src: "checkout-2.avif",
      title: "Checkout",
    },
    {
      src: "ordering.avif",
      title: "Ordering",
    },
    {
      src: "receiving.avif",
      title: "Receiving",
    },
    {
      src: "analytics.avif",
      title: "Analytics",
    },
  ];
  const tabImages = [
    {
      src: "checkout-visual.avif",
    },
    {
      src: "MAST-Order.avif",
    },
    {
      src: "MAST-Receiving.avif",
    },
    {
      src: "analytics-visual.avif",
    },
  ];

  const [currentTabImage, setCurrentTabImage] = useState(0);
  const [prevTabImage, setPrevTabImage] = useState(null);

  const [isAnimating, setIsAnimating] = useState(false);

  const handleImageChange = (newIndex) => {
    clearInterval(timer);
    if (newIndex === currentTabImage || isAnimating) return;

    setPrevTabImage(currentTabImage);
    setCurrentTabImage(newIndex);
    setIsAnimating(true);

    // Reset after animation ends (500ms matches transition duration)
    var timer = setTimeout(() => {
      setPrevTabImage(null);
      setIsAnimating(false);
    }, 200);
  };

  return (
    <div
      style={{
        backgroundImage: "url(home-left.avif), url(home-right.avif)",
        backgroundPosition: "left bottom, right bottom",
        backgroundRepeat: "no-repeat, no-repeat",
        backgroundSize: "50% auto, 50% auto",
      }}
      className="min-h-screen perspective-distant w-full text-center items-center flex flex-col pt-35"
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

      <div
        className={`w-200 mt-20 p-3 mb-20 relative rounded-xl transition ease-in-out duration-300 border border-neutral-500 ${
          currentTabImage == 0 ? "rotate-x-10 " : ""
        }`}
      >
        <div className="relative h-120 w-full rounded-lg overflow-hidden ">
          {/* Previous Image (fades out, scales down) */}

          {prevTabImage != null && (
            <img
              src={tabImages[prevTabImage].src}
              alt=""
              className={`animate-fadeOut absolute left-0 top-0 h-full w-full z-10 `}
            />
          )}

          {/* Current Image (fades in, scales up slightly) */}
          <img
            key={currentTabImage}
            src={tabImages[currentTabImage].src}
            alt=""
            className={`animate-fadeIn absolute left-0 top-0 h-full w-full z-10 `}
          />
        </div>

        <div className="flex z-12 items-center gap-5 justify-center -bottom-5   left-1/2 -translate-x-1/2 absolute">
          {tabConfigs.map(({ src, title }, indx) => {
            return (
              <div
                key={indx}
                className="bg-primary rounded-lg relative z-1 border border-neutral-500  group cursor-pointer"
                onMouseEnter={() => handleImageChange(indx)}
              >
                <span
                  className="text-white h-fit text-xs bg-primary px-2 py-2 font-inter rounded-lg absolute bottom-full opacity-0 group-hover:opacity-100 transition duration-200 group-hover:-translate-y-5 left-1/2 -translate-x-1/2"
                  aria-hidden="true"
                >
                  {title}
                </span>
                <img src={src} className="h-15 z-10" alt="logo" />
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
