"use client";
// import { MovieDetals } from "@/types";
import {
  MovieDetailType,
  CrewType,
  CastType,
  SearchType,
} from "@/app/details/[id]/page";
import Image from "next/image";
import { useState } from "react";
import YouTube from "react-youtube";
import { MovieTrailer } from "./MovieTrailer";
import { Mapping } from "./Mapping";

// type MovieDetailProps = {
//   movie: MovieDetals;
// };

type MovieTypeProps = {
  id: string;
  movie: MovieDetailType;
  cast: CastType[];
  crew: CrewType[];
  similar: MovieDetailType;
  trailerKey: string;
};
{
  /* // const jujigchin = cast?.map((el)=>{}) ?? "Тодорхойгүй";
  // .filter(
  //   (w: { job: string; department: string }) => w.department === "Writing"
  // )
  // .map((w: { name: string }) => w.name)
  // .slice(0, 3);

  // console.log(cast);
  // console.log(movie.adult); */
}
export const MovieDetail = ({
  id,
  movie,
  cast,
  crew,
  similar,
  trailerKey,
}: MovieTypeProps) => {
  function fotmatRuntime(totalMinutes: number) {
    const hours = Math.floor(totalMinutes / 60);
    const minutes = totalMinutes % 60;
    return `${hours}h ${minutes}m`;
  }
  // console.log(similar);
  const firstFiveSimilar = similar.slice(0, 5);
  return (
    <div className="w-full flex flex-col gap-8 md:px-[180px]">
      <div className="w-full flex flex-col gap-4">
        <div className="flex w-full justify-between items-center px-[20px] gap-10">
          <div className="w-[211px] flex flex-col  gap-1">
            <div className=" text-2xl leading-[32px] font-semibold text-[#09090B]">
              {movie.original_title}
            </div>
            <div className=" flex text-sm leading-5 font-normal text-[#09090B]">
              {movie.release_date} • {movie.adult ? "R" : "PG"} •{" "}
              {fotmatRuntime(movie.runtime)}
            </div>
          </div>
          <div>
            {/* <div>Rating</div> */}

            <div className="flex pr-3">
              <Image src={"/star.png"} alt="star" width={24} height={24} />

              <div>
                <p className="text-sm leading-5 font-bold">
                  {movie.vote_average.toFixed(1)}/
                  <span className="text-sm leading-5 font-normal text-muted-foreground">
                    10
                  </span>
                </p>
                <div className="text-sm leading-5 font-normal">
                  {`${(movie.vote_count / 1000).toFixed(1)}k`}
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* Trailer */}
        <div className="w-full px-5 md:flex md:gap-8 md:w-full">
          <div className="hidden md:flex relative min-w-[130px] md:w-[290px]  max-h-[428px]">
            <Image
              src={`https://image.tmdb.org/t/p/original${movie.poster_path}`}
              fill
              alt="movie"
              className="object-cover"
            />
          </div>
          <div className="relative items-center w-full aspect-[3/2] max-w-[760px] max-h-[428px]">
            <Image
              src={`https://image.tmdb.org/t/p/original${movie.backdrop_path}`}
              fill
              alt="movie"
              className="object-cover"
            />
            <div className="absolute z-1 bottom-0">
              <MovieTrailer movie={movie} trailerKey={trailerKey} />
            </div>
          </div>
        </div>
      </div>
      {/* poster overview */}
      <div className=" flex flex-col gap-5 w-full">
        <div className="w-full flex justify-between px-5  ">
          <div className="relative  w-[100px] h-[148px] sm:w-[150px] sm:h-[200px] md:hidden">
            <Image
              src={`https://image.tmdb.org/t/p/original${movie.poster_path}`}
              fill
              alt="movie"
              className="object-cover"
            />
          </div>
          <div className="w-[201px] sm:w-[400px] md:w-full ">
            <div className=" w-full flex flex-col gap-5">
              <div className="flex flex-wrap gap-2">
                {movie.genres.map((genre, index) => (
                  <div key={genre.id} className="flex">
                    {/* {index !== 0 && <p className="mr-2">•</p>} */}
                    <p className="border border-[#E4E4E7] rounded-full px-[10px] py-[2px] text-xs leading-4 font-[600]">
                      {genre.name}
                    </p>
                  </div>
                ))}
              </div>
              <div className="w-full">{movie.overview}</div>
            </div>
          </div>
        </div>

        <div className="w-full flex flex-col px-5 gap-5">
          <div className="flex gap-[53px]">
            <p className="w-[64px]">Director</p>
            <div className="flex w-[218px]">
              {crew
                .filter((el) => el.job === "Director")
                .map((el, index) => (
                  <p key={index}>{el.name}</p>
                ))}
            </div>
          </div>
          <div className="flex gap-[53px]">
            <p className="w-[64px]">Writers</p>
            <div className="w-[218px]">
              {crew
                ?.filter(
                  (el) =>
                    el.department === "Writing" &&
                    ["Story", "Novel", "Writer"].some((word) =>
                      el.job.includes(word)
                    )
                )
                .map((el) => el.name)}
            </div>
          </div>
          <div className="flex items-center gap-[53px]">
            <p className="w-[64px]">Stars</p>
            <div className="flex flex-wrap w-[218px]">
              {cast.slice(0, 4).map((el, index) => (
                <>
                  {index !== 0 && <p className="mr-2">•</p>}
                  <p className="text-[16px] leading-6 font-[400]">{el.name} </p>
                </>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="w-full">
        <Mapping title="More like this" filteredMovies={firstFiveSimilar} />
      </div>
    </div>
  );
};
