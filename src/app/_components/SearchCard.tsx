import Image from "next/image";
// import { UpcomingProps } from "./Upcoming";
import { SearchType } from "./SearchInput";

type PropsType = {
  id: number;
  title: string;
  src: string;
  rating: number;
  releaseYear: string;
  genreId: number[];
};
export const SearchCard = ({
  id,
  title,
  src,
  rating,
  releaseYear,
  genreId,
}: PropsType) => {
  return (
    // <div className="flex gap-4 items-center w-[335px] h-[729px] md:w-[577px]">
    <div className="flex gap-2 px-2 items-center h-full w-[311px] md:w-[553px]">
      <div className="relative w-[67px] h-[100px] ">
        <Image
          src={src}
          alt="movie"
          fill
          objectFit="cover"
          className="rounded-md"
        />
      </div>
      <div className="w-[212px] md:w-[454px] h-full flex flex-col">
        <div className="flex flex-col w-full h-full">
          <p className="text-lg leading-7">{title}</p>
          <div className="flex gap-1">
            <Image src={"/star.png"} alt="star" width={16} height={16} />
            <p className="text-sm leading-5 ">
              {rating}/<span className="text-muted-foreground">10</span>
            </p>
          </div>
        </div>
        <div className="flex justify-between h-[36px] w-full">
          <p>{releaseYear}</p>
          <p>See more</p>
        </div>
      </div>
    </div>
  );
};
