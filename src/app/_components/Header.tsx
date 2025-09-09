"use client";
import { Film, ChevronDown, Search, Sun, Moon } from "lucide-react";
import { Button } from "@/components/ui/button";

import { useTheme } from "next-themes";
import { Home } from "./Home";
import { SearchInput } from "./SearchInput";

export const Header = () => {
  return (
    <div className="w-full h-[59px] px-5 lg:px-10 pb-6 flex justify-center items-center">
      <div className="w-full h-[40px] flex justify-between items-center">
        {/* <Home /> */}
        <SearchInput />
      </div>
    </div>
  );
};
