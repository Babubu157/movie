"use client";
import { ChevronDown, Moon, Search, Sun } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { Film } from "lucide-react";
import { SearchMobile } from "./SearchMobile";
import { Genre } from "./Genre";
import { getSearchApi } from "@/hooks/getSearchApi";
import { SearchRestult } from "./SearchResult";

export type SearchMobileProps = {
  clickHandler: () => void;
  searchHandler: (event: React.ChangeEvent<HTMLInputElement>) => void;
};

export type SearchType = {
  id: number;
  title: string;
  poster_path: string;
  vote_average: number;
  release_date: string;
  genre_ids: number[];
};

export const SearchInput = () => {
  const [isClicked, setIsClicked] = useState<boolean>(false);
  const [isDropped, setIsDropped] = useState<boolean>(false);

  const clickHandler = () => {
    setIsClicked((prev) => !prev);
  };

  const genreHandler = () => {
    setIsDropped((prev) => !prev);
  };

  const { setTheme, resolvedTheme } = useTheme();
  const isDarkThemeActive = resolvedTheme === "dark";
  const toggleTheme = () => setTheme(isDarkThemeActive ? "light" : "dark");
  const [search, setSearch] = useState("");
  const [searchResult, setSearchResult] = useState<SearchType[]>([]);

  const searchHandler = (event: React.ChangeEvent<HTMLInputElement>) => {
    // console.log(event.target.value, "gg");

    setSearch(event.target.value);
  };

  useEffect(() => {
    const searchFunction = async () => {
      const result = await getSearchApi(search, 1);
      setSearchResult(result?.results);
      console.log(searchResult, "res");
    };
    searchFunction();
  }, [search]);

  return (
    <div className="w-full">
      <div className="hidden sm:flex w-full gap-[12px] items-between justify-between">
        <div className="flex gap-2 items-center justify-center">
          <Film color="#4338CA" />
          <a href="/" className="text-[#4338CA] font-bold italic">
            Movie Z
          </a>
        </div>
        <div className="flex relative">
          <div className="flex items-center w-[97px] h-[36px] rounded-lg ">
            <Button
              className="bg-[#fff]"
              variant={"outline"}
              onClick={genreHandler}
            >
              <ChevronDown width={16} height={16} className="outline-none" />
              Genre
            </Button>

            {isDropped && <Genre />}
          </div>

          <div className="flex border border-[#E4E4E7] w-[379px] h-[36px] items-center rounded-lg px-3">
            <Search />
            <Input
              placeholder="Search.."
              className=" border-none bg-transparent outline-none"
              onChange={searchHandler}
              value={search}
            />
            <div className="absolute top-8 -left-10 z-10 mt-2">
              {search && searchResult.length != 0 && (
                <SearchRestult
                  // poster_path={searchResult.poster_path}
                  // title={searchResult.title}
                  searchResult={searchResult}
                  setSearch={setSearch}
                />
              )}

              {search && searchResult.length === 0 && (
                <p className="w-[577px] h-[95px] bg-white flex items-center justify-center rounded-xs">
                  No results found.
                </p>
              )}
            </div>
            {/* <Search
              size={22}
              color={"#90a4ae"}
              className="hidden md:flex absolute ml-[105px] p-1"
            /> */}
          </div>
          {/* <div className={`flex relative `}>
            <Search
              onClick={searchHandler}
              size={22}
              color={"#90a4ae"}
              className={`flex md:hidden absolute right-[50px] p-1 bg-white rounded-sm w-[36px] h-[36px] border border-[#F3F4F6] p-2 ${
                phoneGenreSearch ? "hidden" : "flex"
              }`}
            />
          </div> */}
        </div>

        <div className="flex">
          <Button size="icon" onClick={toggleTheme}>
            {isDarkThemeActive ? <Sun /> : <Moon />}
          </Button>
        </div>
      </div>
      <div className="flex ms:hidden w-full justify-between">
        {isClicked ? (
          <div>
            <SearchMobile
              clickHandler={clickHandler}
              searchHandler={searchHandler}
            />
            <div className="flex md:hidden absolute z-10 mt-2">
              {search && (
                <SearchRestult
                  // poster_path={searchResult.poster_path}
                  // title={searchResult.title}
                  searchResult={searchResult}
                  setSearch={setSearch}
                />
              )}

              {search && searchResult.length === 0 ? (
                <p className="w-[335px] h-[95px] bg-white flex items-center justify-center rounded-xs">
                  No results found.
                </p>
              ) : null}
            </div>
          </div>
        ) : (
          <div className="flex w-full sm:hidden justify-between">
            <div className="flex sm:hidden gap-2 items-center justify-center">
              <Film color="#4338CA" />
              <p className="text-[#4338CA] font-bold italic">Movie Z</p>
            </div>
            <div className="flex  gap-3">
              <Button onClick={clickHandler}>
                <Search />
              </Button>
              <Button size="icon" onClick={toggleTheme}>
                {isDarkThemeActive ? <Sun /> : <Moon />}
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
