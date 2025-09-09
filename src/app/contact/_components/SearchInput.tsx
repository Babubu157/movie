import { Search } from "lucide-react";

type SearchInputProps = {
  searchHandler: (_event: React.ChangeEvent<HTMLInputElement>) => void;
};
export const SearchInput = ({ searchHandler }: SearchInputProps) => {
  return (
    <div className="flex gap-[4px] bg-gray-200 rounded-[6px] items-center p-2 ">
      <Search className="h-[20px] w-[20px]" />
      <input className="w-full cursor-pointer" onChange={searchHandler}></input>
    </div>
  );
};
