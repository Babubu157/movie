import { MovieCard } from "./MovieCard";
import { SeeMore } from "./SeeMore";
import { useTheme } from "next-themes";
import Link from "next/link";
import { useState, useEffect } from "react";
import { heroMoviesType } from "./CarouselBanner";

type MappingType = {
  title: string;
  filteredMovies: heroMoviesType[];
};
export const Mapping = ({ title, filteredMovies }: MappingType) => {
  const { setTheme, resolvedTheme } = useTheme();
  const isDarkThemeActive = resolvedTheme === "dark";
  return (
    <div className="flex flex-col gap-8 pb-13">
      <SeeMore text={title} filteredMovies={filteredMovies} />
      <div className="w-full grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
        {filteredMovies.map((movie, index) => (
          <div
            key={index}
            className={`${
              isDarkThemeActive
                ? "bg-[#27272A] text-[#FAFAFA]"
                : "bg-[#F4F4F5] text-[#09090B]"
            } rounded-lg`}
          >
            <Link href={`/details/${movie.id}`}>
              <MovieCard
                src={`https://image.tmdb.org/t/p/original${movie.poster_path}`}
                rating={movie.vote_average}
                title={movie.original_title}
              />
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};
