import React from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import AutoScroll from "embla-carousel-auto-scroll";

const Instarament = () => {
  const instruments = [
    {
      id: 1,
      name: "Piano",
      image:
        "https://cdn.pixabay.com/photo/2017/10/08/17/22/cello-2830670_1280.jpg",
    },
    {
      id: 2,
      name: "Guitar",
      image:
        "https://cdn.pixabay.com/photo/2015/06/08/08/30/instruments-801271_640.jpg",
    },
    {
      id: 3,
      name: "Violin",
      image:
        "https://cdn.pixabay.com/photo/2017/10/08/17/22/cello-2830670_1280.jpg",
    },
    {
      id: 4,
      name: "Drums",
      image:
        "https://cdn.pixabay.com/photo/2015/06/08/08/30/instruments-801271_640.jpg",
    },
    {
      id: 5,
      name: "Saxophone",
      image:
        "https://cdn.pixabay.com/photo/2014/11/26/15/20/saxophone-546303_640.jpg",
    },
    {
      id: 6,
      name: "Flute",
      image:
        "https://cdn.pixabay.com/photo/2017/10/08/17/22/cello-2830670_1280.jpg",
    },
    {
      id: 7,
      name: "Flute",
      image:
        "https://cdn.pixabay.com/photo/2017/10/08/17/22/cello-2830670_1280.jpg",
    },
    {
      id: 8,
      name: "Flute",
      image:
        "https://cdn.pixabay.com/photo/2017/10/08/17/22/cello-2830670_1280.jpg",
    },
    {
      id: 9,
      name: "Flute",
      image:
        "https://cdn.pixabay.com/photo/2017/10/08/17/22/cello-2830670_1280.jpg",
    },
    {
      id: 10,
      name: "Flute",
      image:
        "https://cdn.pixabay.com/photo/2017/10/08/17/22/cello-2830670_1280.jpg",
    },
  ];

  return (
    <div className="relative w-full max-w-[85%] mx-auto py-12 px-4">
      <div className="mb-10">
        <h2 className="text-green-200 text-3xl md:text-[45px]">
          Facilities
        </h2>
        <hr className="w-[30%] border-t-2 border-green-200 opacity-20 mx-auto mt-4" />
      </div>
      <Carousel
        opts={{
          align: "start",
          loop: true, // continuous loop
        }}
        plugins={[
          AutoScroll({
            speed: 2, // 🔥 control marquee speed
            stopOnInteraction: false,
            stopOnMouseEnter: true,
          }),
        ]}
        className="w-full"
      >
        <CarouselContent>
          {instruments.map((instrument) => (
            <CarouselItem
              key={instrument.id}
              className="basis-1/2 md:basis-1/3 lg:basis-1/3"
            >
              <div className="p-1">
                <div className="rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
                  <div className="relative aspect-square">
                    <img
                      src={instrument.image}
                      alt={instrument.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
      {/* <div className="pointer-events-none absolute top-0 h-full w-12 bg-gradient-to-r from-black via-black/50 to-transparent"></div>
      <div className="pointer-events-none absolute z-10 right-0 top-0 h-full w-12 bg-gradient-to-l from-black via-black/50 to-transparent"></div> */}
    </div>
  );
};

export default Instarament;
