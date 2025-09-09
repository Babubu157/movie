import { Button } from "@/components/ui/button";
import Image from "next/image";

export default function Home() {
  const nas: number = 30;
  const ner: string = "Bold";
  const phoneNumber: Array<number> = [9999, 8888];
  const favFruits: Array<string> = ["banana", "mango", "berry"];
  type kidsGenderType = "male" | "female";
  interface Kids {
    kidsName: string;
    kidsBirthYear: number;
    kidsGender: kidsGenderType;
  }

  const kids: Kids[] = [
    {
      kidsName: "Tegsh",
      kidsBirthYear: 2015,
      kidsGender: "male",
    },
    {
      kidsName: "jak",
      kidsBirthYear: 2015,
      kidsGender: "male",
    },
  ];
  return (
    <div>
      Bi {nas}tai. Namaig {ner} gedeg. Yaraltai uyed holbogdoh dugar{" "}
      {phoneNumber.map((el, index) => (
        <span key={index}>Dugaar{`${index + 1}: ${el} `}</span>
      ))}
      . Bi{" "}
      {favFruits.map((el, index) => (
        <span key={index}>{el} </span>
      ))}{" "}
      jimsend durtai.
      <Button className="">
        <p className="">test button</p>
      </Button>
    </div>
  );
}
