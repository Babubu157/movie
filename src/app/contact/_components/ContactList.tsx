import { List } from "./_components/List";
import { SearchInput } from "./_components/SearchInput";

export const ContactList = () => {
  return (
    <div className="w-[400px] p-2 rounded-[6px] border border-red-500 bg-white-300">
      <div className="text-bold text-2xl ">Contacts</div>
      <SearchInput searchHandler={searchHandler} />
      {filteredContact?.map((el, index) => {
        return (
          <List
            key={index}
            firstName={el.firstName}
            lastName={el.lastName}
            company={el.company}
          />
        );
      })}
      {/* <div className="p-2">
        {!filteredContact ? (
          <div>
            {contacts.map((el, index) => (
              <List
                key={index}
                firstName={el.firstName}
                lastName={el.lastName}
                company={el.company}
              />
            ))}
          </div>
        ) : (
          <div>
            {filteredContact.map((el, index) => (
              <List
                key={index}
                firstName={el.firstName}
                lastName={el.lastName}
                company={el.company}
              />
            ))}
          </div>
        )}
      </div> */}
    </div>
  );
};
