import { MovieCard } from "./MovieCard";
import { SeeMore } from "./SeeMore";
import { useTheme } from "next-themes";
import { getPopularApi } from "@/hooks/getPopularApi";
import { getTopRatedApi } from "@/hooks/getTopRatedApi";
import { useState, useEffect } from "react";
import { heroMoviesType } from "./CarouselBanner";
import { Mapping } from "./Mapping";
import { getUpcomingApi } from "@/hooks/getUpcomigApi";

// export type UpcomingProps = { rating: number; src: string; title: string };

export const MovieSections = () => {
  const [upcomingMovies, setUpcomingMovies] = useState<heroMoviesType[]>([]);
  const [popularMovies, setPopularMovies] = useState<heroMoviesType[]>([]);
  const [topRatedMovies, setTopRatedMovies] = useState<heroMoviesType[]>([]);

  // useEffect(() => {
  //   const upcomingSection = async () => {
  //     const response = await getUpcomingApi();
  //     const firstTen = response?.results.splice(0, 10);
  //     setUpcomingMovies(firstTen);
  //     console.log(firstTen);
  //   };

  //   upcomingSection();
  // });

  useEffect(() => {
    const fetchAllMovies = async () => {
      const [popularResponse, upcomingResponse, topRatedResponse] =
        await Promise.all([
          getUpcomingApi(),
          getPopularApi(),
          getTopRatedApi(),
        ]);

      setUpcomingMovies(upcomingResponse.results?.slice(0, 10) || []);
      setPopularMovies(popularResponse.results?.slice(0, 10) || []);
      setTopRatedMovies(topRatedResponse.results?.slice(0, 10) || []);
    };

    fetchAllMovies();
  }, []);

  // const { setTheme, resolvedTheme } = useTheme();
  // const isDarkThemeActive = resolvedTheme === "dark";
  return (
    <div className="w-full px-[20px] md:px-[40px] lg:px-[80px]">
      <Mapping title="Upcoming" filteredMovies={upcomingMovies} />
      <Mapping title="Popular" filteredMovies={popularMovies} />
      <Mapping title="Top rated" filteredMovies={topRatedMovies} />
    </div>
  );
};
