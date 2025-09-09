import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { heroMoviesType } from "./CarouselBanner";

type propsType = { text: string; filteredMovies: heroMoviesType[] };
export const SeeMore = ({ text, filteredMovies }: propsType) => {
  return (
    <div className="flex w-full justify-between">
      <p className="text-2xl leading-8 font-bold">{`${text}`}</p>
      <Link href={text.toLowerCase()}>
        <button className="flex items-center gap-2">
          See more
          <ArrowRight />
        </button>
      </Link>
    </div>
  );
};
