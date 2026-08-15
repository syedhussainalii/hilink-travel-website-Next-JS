"use client";

import Image from "next/image";
import { useRef } from "react";

const campData = [
  {
    id: 1,
    title: "Putuk Truno Camp",
    location: "Prigen, Pasuruan",
    image: "/img-1.png",
  },
  {
    id: 2,
    title: "Mountain View Camp",
    location: "Somewhere in the Wilderness",
    image: "/img-2.png",
  },
];

const Camp = () => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);
  const startX = useRef(0);
  const scrollLeft = useRef(0);

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    isDragging.current = true;
    if (!scrollRef.current) return;
    startX.current = e.pageX - scrollRef.current.offsetLeft;
    scrollLeft.current = scrollRef.current.scrollLeft;
  };

  const handleMouseLeave = () => {
    isDragging.current = false;
  };

  const handleMouseUp = () => {
    isDragging.current = false;
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDragging.current) return;
    if (!scrollRef.current) return;
    e.preventDefault();
    const x = e.pageX - scrollRef.current.offsetLeft;
    const walk = (x - startX.current) * 1.5;
    scrollRef.current.scrollLeft = scrollLeft.current - walk;
  };

  return (
    <section className="w-full px-6 py-16 overflow-hidden relative">
      <div
        ref={scrollRef}
        onMouseDown={handleMouseDown}
        onMouseLeave={handleMouseLeave}
        onMouseUp={handleMouseUp}
        onMouseMove={handleMouseMove}
        className="flex gap-6 pb-4 cursor-grab select-none overflow-hidden"
      >
        {campData.map((camp) => (
          <div
            key={camp.id}
            className="relative min-w-[100%] sm:min-w-[600px] md:min-w-[750px] lg:min-w-[1100px] 
                       h-[500px] sm:h-[550px] md:h-[600px] lg:h-[700px] 
                       rounded-3xl overflow-hidden flex-shrink-0"
          >
            {/* Image */}
            <Image
              src={camp.image}
              alt={camp.title}
              fill
              className="object-cover rounded-3xl"
            />

            {/* Top Left Info */}
            <div className="absolute top-4 left-4 bg-white/90 px-4 py-2 rounded-xl shadow-md z-20">
              <h3 className="font-semibold text-black text-sm sm:text-base">
                {camp.title}
              </h3>
              <p className="text-xs text-gray-600">{camp.location}</p>
            </div>

            {/* Avatars */}
            <div className="absolute bottom-[130px] sm:bottom-[140px] md:bottom-[150px] left-4 flex items-center gap-2 z-20">
              {[1, 2, 3, 4].map((num) => (
                <div
                  key={num}
                  className="w-8 h-8 sm:w-9 sm:h-9 rounded-full border-2 border-white overflow-hidden -ml-2 first:ml-0"
                >
                  <Image
                    src={`/person-${num}.png`}
                    alt={`Person ${num}`}
                    width={36}
                    height={36}
                  />
                </div>
              ))}
              <span className="ml-3 text-white font-semibold text-xs sm:text-sm">
                50+ Joined
              </span>
            </div>

            {/* Green Text Box – Only for first image */}
            {camp.id === 1 && (
              <div className="hidden md:block absolute bottom-5 right-5 z-30 w-[90%] max-w-[600px]">
                <div className="bg-green-50 p-6 md:p-8 lg:p-10 rounded-3xl relative overflow-hidden">
                  <h2 className="text-white text-2xl md:text-3xl lg:text-4xl font-semibold leading-tight">
                    Feeling <span className="font-extrabold">Lost</span> And Not
                    Knowing The Way?
                  </h2>
                  <p className="text-white/90 text-sm md:text-base mt-3">
                    Starting from the anxiety of the climbers when visiting a
                    new climbing location, the possibility of getting lost is
                    very large. That’s why we are here for those of you who want
                    to start an adventure.
                  </p>
                  <Image
                    src="/quote.svg"
                    alt="quote"
                    width={186}
                    height={219}
                    className="absolute -top-10 -right-10 w-28 md:w-32 opacity-20"
                  />
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* ✅ Green Box on Mobile - shown below image (hidden on md and above) */}
      <div className="mt-6 md:hidden">
        <div className="bg-green-50 p-5 rounded-3xl relative overflow-hidden w-full max-w-[95%] mx-auto">
          <h2 className="text-white text-xl font-semibold leading-tight">
            Feeling <span className="font-extrabold">Lost</span> And Not Knowing
            The Way?
          </h2>
          <p className="text-white/90 text-sm mt-3">
            Starting from the anxiety of the climbers when visiting a new
            climbing location, the possibility of getting lost is very large.
            That’s why we are here for those of you who want to start an
            adventure.
          </p>
          <Image
            src="/quote.svg"
            alt="quote"
            width={186}
            height={219}
            className="absolute -top-10 -right-10 w-28 opacity-20"
          />
        </div>
      </div>
    </section>
  );
};

export default Camp;