"use client";
import { getHeroApi } from "@/hooks/getHeroApi";
import { CarouselBanner } from "./_components/CarouselBanner";
import { MovieSections } from "./_components/MovieSections";
import { Footer } from "./_components/Footer";

export default function Home() {
  return (
    <div className="flex flex-col w-full gap-[52px]">
      <CarouselBanner />
      <MovieSections />
      {/* <iframe
        width="560"
        height="315"
        src="https://www.youtube.com/embed/KkK1QqknaQM?si=uWdYEkVy8wJ6AyUj"
        title="YouTube video player"
        frameborder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        referrerpolicy="strict-origin-when-cross-origin"
        allowfullscreen
      ></iframe> */}
    </div>
  );
}
