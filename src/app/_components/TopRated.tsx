import { MovieCard } from "./MovieCard";
import { SeeMore } from "./SeeMore";
import { useTheme } from "next-themes";
import { getUpcomingApi } from "@/hooks/GetUpcomigApi";
import { useState, useEffect } from "react";

export type UpcomingProps = { rating: number; src: string; title: string };

export const Upcoming = () => {
  const [upcomingMovies, setUpcomingMovies] = useState<heroMoviesType[]>([]);

  useEffect(() => {
    const upcomingSection = async () => {
      const response = await getUpcomingApi();
      const firstTen = response?.results.splice(0, 10);
      setUpcomingMovies(firstTen);
      console.log(firstTen);
    };

    upcomingSection();
  });

  const { setTheme, resolvedTheme } = useTheme();
  const isDarkThemeActive = resolvedTheme === "dark";
  return (
    <div className="flex flex-col gap-8 ">
      <SeeMore text={"Upcoming"} />
      <div className="w-full px-[20px] md:px-[40px] lg:px-[80px] grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-8">
        {upcomingMovies.map((movie, index) => (
          <div
            key={index}
            className={`${
              isDarkThemeActive
                ? "bg-[#27272A] text-[#FAFAFA]"
                : "bg-[#F4F4F5] text-[#09090B]"
            } rounded-lg`}
          >
            <MovieCard
              src={`https://image.tmdb.org/t/p/original${movie.poster_path}`}
              rating={movie.vote_average}
              title={movie.original_title}
            />
          </div>
        ))}
      </div>
    </div>
  );
};
