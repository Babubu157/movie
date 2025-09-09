type ContactProps = {
  firstName: string;
  lastName?: string;
  company?: string | number;
  phoneNumber: number;
};

export const ContactDetail = ({
  firstName,
  lastName,
  company,
  phoneNumber,
}: ContactProps) => {
  return (
    <div>
      <div>
        {firstName} {lastName} {company}
      </div>
      <div>{phoneNumber}</div>
    </div>
  );
};
