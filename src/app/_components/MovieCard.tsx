import Image from "next/image";
// import { UpcomingProps } from "./Upcoming";

type MovieProps = {
  rating: number;
  src: string;
  title: string;
};
export const MovieCard = ({ rating, src, title }: MovieProps) => {
  return (
    <div>
      <div className="relative w-full h-[233px] lg:h-[340px]">
        <Image
          src={src}
          alt="movie"
          fill
          objectFit="cover"
          className="rounded-t-lg"
        />
      </div>
      <div className="flex flex-col gap-1 px-2 h-full">
        <div className="flex gap-1 items-center">
          <Image src={"/star.png"} alt="star" width={16} height={16} />
          <p className="text-sm leading-5 ">
            {rating.toFixed(1)}/
            <span className="text-muted-foreground">10</span>
          </p>
        </div>
        <p className="text-lg leading-7">{title}</p>
      </div>
    </div>
  );
};
