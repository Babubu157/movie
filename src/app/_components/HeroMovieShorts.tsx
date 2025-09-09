import Image from "next/image";
import { Button } from "@/components/ui/button";
import { heroMoviesType } from "./CarouselBanner";

type heroMovieType = {
  heroMovie: heroMoviesType;
  textColor: string;
  buttonColor: string;
};

export const HeroMovieShorts = ({
  heroMovie,
  textColor,
  buttonColor,
}: heroMovieType) => {
  return (
    <div className=" absolute flex flex-col gap-4 w-[375px] sm:w-[404px] h-[264px] z-5 p-5">
      <div>
        <p className={`${textColor} font-[16px]`}>Now playing:</p>
        <h1 className={`sm:text-4xl font-bold ${textColor}`}>
          {heroMovie.original_title}
        </h1>
        <div className="flex items-center gap-[10px]">
          <Image src={"/star.png"} alt="star" width={20} height={20}></Image>
          <div>
            <span className={`font-[18px] ${textColor}`}>
              {heroMovie.vote_average}
            </span>
            <span className=" font-[18px] text-[#71717A]">/10</span>
          </div>
        </div>
      </div>
      <p className={`${textColor} font-[42px]`}>{heroMovie.overview}</p>
      <Button
        variant="outline"
        className={`rounded-md ${buttonColor} px-4 py-2 w-fit`}
      >
        Watch trailer
      </Button>
    </div>
  );
};
