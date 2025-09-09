"use client";

import { useState } from "react";
import { ContactList } from "./_components/ContactList";
import { ContactDetail } from "./_components/ContactDetail";

const components = [ContactList, ContactDetail];

export type Contact = {
  firstName: string;
  lastName?: string;
  company?: string | number;
  phoneNumber: number;
};

const contacts: Array<Contact> = [
  {
    firstName: "Alden",
    phoneNumber: 789899890,
  },
  {
    firstName: "Alex",
    phoneNumber: 583899390,
  },
  {
    firstName: "Aubrey",
    company: "WeddingPal",
    phoneNumber: 890388934,
  },
  {
    firstName: "Charlemegne",
    lastName: "Aunt",
    phoneNumber: 343453533,
  },
  {
    firstName: "Dodie",
    lastName: "Aunt",
    phoneNumber: 789798798,
  },
  {
    firstName: "AwkwardNoodle",
    phoneNumber: 123243534,
  },
  {
    firstName: "Betsy",
    lastName: "Le",
    phoneNumber: 324234243,
  },
  {
    firstName: "Cousin",
    lastName: "Bridget",
    phoneNumber: 890807877,
  },
  {
    firstName: "Karen",
    lastName: "Bush",
    company: "J&S landlady",
    phoneNumber: 676867967,
  },
  {
    firstName: "Catherine",
    phoneNumber: 498098987,
  },
];

export default function Home() {
  const [ind, setInd] = useState(0);
  const [input, setInput] = useState("");

  const searchHandler = (event: React.ChangeEvent<HTMLInputElement>) => {
    setInput(event.target.value);
  };

  //   console.log(input);

  const filteredContact = contacts.filter((el) => {
    if (
      el.firstName.toLowerCase().includes(input) ||
      el.lastName?.toLowerCase().includes(input)
    ) {
      return el;
    }
  });
  console.log(filteredContact);

  const Pages = components[ind];

  return <Pages setInd={setInd} />;
}
