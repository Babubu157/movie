type ListProps = {
  firstName: string;
  lastName?: string;
  company?: string | number;
};

export const List = ({ firstName, lastName, company }: ListProps) => {
  // const hevleh = () => {
  //   console.log("JI");
  // };

  const clickHandler = (event: React.MouseEvent<HTMLDivElement>) => {};

  return (
    <div>
      <div onClick={clickHandler}>
        {firstName} {lastName} {company}
      </div>

      <div className="w-full h-[1px] border border-1 border-gray-200"></div>
    </div>
  );
};
