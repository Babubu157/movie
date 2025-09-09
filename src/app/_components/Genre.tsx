import { Button } from "@/components/ui/button";
import { ChevronRight } from "lucide-react";

export const Genre = () => {
  const nav = [
    "Action",
    "Adventure",
    "Animation",
    "Biography",
    "Comedy",
    "Crime",
    "Documentary",
    "Drama",
    "Family",
    "Fantasy",
    "Film-Noir",
    "Game-Show",
    "History",
    "Horror",
    "Music",
    "Musical",
    "Mystery",
    "News",
    "Romance",
    "Short",
    "Sport",
    "Talk-show",
    "Thriller",
    "War",
    "Western",
  ];

  return (
    <div className="p-5 w-[335px] sm:w-[450px] lg:w-[577px] absolute z-5 top-[70px] bg-[#FFFFFF] rounded-lg">
      <div>
        <h3 className="text-[#09090B] text-2xl font-bold">Genres</h3>
        <p className="text-[#09090B]">See lists of movies by genre</p>
      </div>
      <div className="w-[315px] sm:w-[420px] lg:w-[537px] border-1 border-[#E4E4E7] my-[10px]"></div>
      <div className="flex items-center flex-wrap gap-4">
        {nav.map((el, ind) => (
          <Button key={ind} className="rounded-full">
            {el}
            <ChevronRight />
          </Button>
        ))}
      </div>
    </div>
  );
};
