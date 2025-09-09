"use client";

import Autoplay from "embla-carousel-autoplay";
import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import type { CarouselApi } from "@/components/ui/carousel";
import { getHeroApi } from "@/hooks/getHeroApi";
import { useEffect, useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { HeroMovieShorts } from "./HeroMovieShorts";
import { useTheme } from "next-themes";

export type heroMoviesType = {
  adult: boolean;
  backdrop_path: string;
  poster_path: string;
  id: number;
  original_title: string;
  overview: string;
  vote_average: number;
};
export function CarouselBanner() {
  // const [api, setApi] = React.useState<CarouselApi>();
  // const [current, setCurrent] = React.useState(0);
  // const [count, setCount] = React.useState(0);
  const [heroMovies, setHeroMovies] = useState<heroMoviesType[]>([]);

  useEffect(() => {
    const nowPlaying = async () => {
      const response = await getHeroApi();
      const firstFIve = response?.results.splice(0, 5);
      setHeroMovies(firstFIve);
    };
    nowPlaying();
  });

  const { setTheme, resolvedTheme } = useTheme();
  const isDarkThemeActive = resolvedTheme === "dark";

  // useEffect(() => {
  //   if (!api) {
  //     return;
  //   }

  //   setCount(api.scrollSnapList().length);
  //   setCurrent(api.selectedScrollSnap() + 1);

  //   api.on("select", () => {
  //     setCurrent(api.selectedScrollSnap() + 1);
  //   });
  // }, [api]);

  return (
    <div className="mx-auto max-w-screen w-full h-[600px]">
      <Carousel
        // setApi={setApi}
        opts={{ loop: true }}
        className="w-full max-w-screen"
        // plugins={[Autoplay({ delay: 2000 })]}
        // onMouseEnter={plugin.current.stop}
        // onMouseLeave={plugin.current.reset}
      >
        <CarouselContent>
          {heroMovies.map((heroMovie, index) => (
            <CarouselItem key={index}>
              <div className="p-0 relative w-full h-[530px] sm:h-[600px]">
                <div className="p-0 relative w-full h-[246px] sm:h-[600px]">
                  <Image
                    src={`https://image.tmdb.org/t/p/original${heroMovie.backdrop_path}`}
                    fill
                    alt="movie"
                    className="object-cover"
                  />
                  <div className="hidden sm:flex absolute z-5 top-[178px] left-[140px]">
                    <HeroMovieShorts
                      heroMovie={heroMovie}
                      buttonColor="bg-[#F4F4F5]"
                      textColor="text-[#FAFAFA]"
                    />
                  </div>
                  <CarouselPrevious
                    variant={"default"}
                    className="absolute top-1/2 left-10"
                  />
                  <CarouselNext
                    variant={"default"}
                    className="absolute top-1/2 right-10"
                  />
                </div>
                <div className="flex sm:hidden absolute z-5 border border-red-500">
                  <HeroMovieShorts
                    textColor={`${
                      isDarkThemeActive ? "text-[#FAFAFA]" : "text-[#09090B]"
                    } `}
                    // buttonColor="text-[#18181B]"
                    buttonColor="bg-[#18181B]"
                    heroMovie={heroMovie}
                  />
                </div>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
      {/* <div className="py-2 text-center text-sm text-muted-foreground">
        Slide {current} of {count}
      </div> */}
    </div>
  );
}
