import React from "react";
import Button from "./Button";
import Image from "next/image";

const GetApp = () => {
  return (
    <section className="flexCenter w-full flex-col pb-[100px]">
      <div className="get-app">
        <div className="z-20 flex w-full flex-1 flex-col items-start justify-center gap-12">
          <h2 className="bold-40 lg:bold-64 xl:max-w-[320px]">
            Get for free now!
          </h2>
          <p className="regular text-gray-10">Available on iOS and Android</p>

          {/* Buttons: horizontal on mobile, vertical on large screens */}
          <div className="flex w-full flex-row gap-3 whitespace-nowrap xl:flex-row">
            <Button
              type="button"
              title="App Store"
              variant="btn_white"
              icon="/apple.svg"
              fullWidthOnMobile
            />
            <Button
              type="button"
              title="Play Store"
              variant="btn_dark_green_outline"
              icon="/android.svg"
              fullWidthOnMobile
            />
          </div>
        </div>

        <div className="flex flex-1 items-center justify-end">
          <div className="relative w-full max-w-[550px] h-auto aspect-[550/870]">
            <Image
              src="/phones.png"
              alt="phone"
              fill
              className="object-contain"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default GetApp;
