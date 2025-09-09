import { ChevronDown, Moon, Search, Sun } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { SearchMobileProps } from "./SearchInput";

export const SearchMobile = ({
  clickHandler,
  searchHandler,
}: SearchMobileProps) => {
  return (
    <div className="flex w-full sm:hidden justify-center w-[299px] h-[44px] items-center">
      <div className="flex items-center">
        <Button className="w-icon">
          <ChevronDown />
        </Button>
        <div className="flex w-full h-[44px] items-center rounded-lg px-3">
          <Search />
          <Input
            placeholder="Search"
            className=" border-none bg-transparent outline-none"
            onChange={searchHandler}
            // value={search}
          ></Input>
        </div>
      </div>
      <Button onClick={clickHandler}>X</Button>
    </div>
  );
};
