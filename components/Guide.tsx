import Image from "next/image";

const Guide = () => {
  return (
    <section className="w-full px-6 py-16 flex flex-col items-center bg">

      {/* Container */}
      <div className="w-full max-w-7xl mx-auto">

        {/* Top Icon + Text */}
        <div className="flex items-center gap-3 mb-4">
          <Image src="/camp.svg" alt="camp" width={32} height={32} />
          <p className="uppercase text-green-600 text-sm font-medium">
            We are here for you
          </p>
        </div>

        {/* Heading & Paragraph */}
        <div className="flex flex-col lg:flex-row justify-between items-start gap-10">
          {/* Heading */}
          <div className="w-full lg:w-1/2">
            <h2 className="text-4xl lg:text-6xl font-bold text-left leading-tight">
              Guide You <br /> to Easy Path
            </h2>
          </div>

          {/* Paragraph */}
          <div className="w-full lg:w-1/2">
            <p className="text-gray-500 text-sm text-left leading-relaxed">
              Only with the hilink application you will no longer get lost and
              get lost again, because we already support offline maps when there
              is no internet connection in the field. Invite your friends,
              relatives and friends to have fun in the wilderness through the
              valley and reach the top of the mountain.
            </p>
          </div>
        </div>
      </div>

      {/* Boat image */}
      <div className="relative w-full max-w-[1440px] mt-20 px-4">
        <div className="overflow-hidden rounded-[30px]">
          <Image
            src="/boat.png"
            alt="boat"
            width={1440}
            height={580}
            className="w-full h-auto object-cover rounded-[30px]"
          />
        </div>

        {/* Overlay box */}
        <div className="absolute bg-white rounded-2xl p-6 shadow-lg transform -translate-x-1/2 left-1/2 top-1/4 md:left-[10%] lg:top-16">
          <div className="flex flex-col gap-6">
            {/* Destination */}
            <div className="flex flex-col">
              <div className="flex justify-between">
                <p className="text-gray-500 text-sm">Destination</p>
                <p className="text-green-500 font-bold text-sm">48 min</p>
              </div>
              <p className="font-bold text-lg mt-2">Aguas Calientes</p>
            </div>

            {/* Start track */}
            <div className="flex flex-col">
              <p className="text-gray-500 text-sm">Start Track</p>
              <p className="font-bold text-lg mt-2 whitespace-nowrap">
                Wonorejo Pasuruan
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Guide;