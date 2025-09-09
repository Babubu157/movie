import { Link } from "lucide-react";
import { SearchCard } from "./SearchCard";
import { SearchType } from "./SearchInput";
import { useRouter } from "next/navigation";
import { SetStateAction } from "react";

export const SearchRestult = ({
  searchResult,
  setSearch,
}: {
  searchResult: SearchType[];
  setSearch: React.Dispatch<SetStateAction<string>>;
}) => {
  const router = useRouter();
  const detailHandler = (path: string) => {
    router.push(path);
    setSearch("");
  };

  return (
    <div className="w-[335px] h-full pt-3 px-3 sm:w-[577px] z-10 bg-white border border-[#E4E4E7] rounded-md flex flex-col gap-2">
      {searchResult?.slice(0, 5).map((el: SearchType, index: number) => (
        <div
          key={index}
          onClick={() => detailHandler(`/details/${el.id}`)}
          className="flex flex-col gap-2"
        >
          <SearchCard
            id={el.id}
            title={el.title}
            src={`https://image.tmdb.org/t/p/original${el.poster_path}`}
            rating={el.vote_average}
            releaseYear={el.release_date}
            genreId={el.genre_ids}
          />
          <div className="border border-[#E4E4E7]}"></div>
        </div>
      ))}

      {searchResult.length === 0 ? (
        <div className="hidden"></div>
      ) : (
        <div className="mb-3 mt-1">sfjagsfjas</div>
      )}
    </div>
  );
};
