import { Mail, Phone, Film, Copyright } from "lucide-react";

export const Footer = () => {
  return (
    <div className="w-full md:flex md:justify-between md:gap-30 px-5 py-10 bg-[#4338CA] text-[#FAFAFA]">
      <div className="flex flex-col gap-3 mb-7">
        <div className="text-base leading-6 font-bold flex gap-2">
          <Film />
          Movie Z
        </div>
        <div className="text-[14px] leading-[20px] font-[400] flex gap-2">
          <Copyright /> 2024 Movie Z. All Rights Reserved
        </div>
      </div>
      <div className="flex gap-[48px] md:gap-[96px]">
        <div className="flex flex-col gap-3">
          <div>Contact information</div>
          <div className="flex flex-col gap-6">
            <div className="flex items-center gap-3">
              <Mail />
              <div>
                <div className="text-[14px] leading-[20px] font-[400]">
                  Email:
                </div>
                <div className="text-[14px] leading-[20px] font-[400]">
                  support@movieZ.com
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Phone />
              <div>
                <div className="text-[14px] leading-[20px] font-[400]">
                  Phone:
                </div>
                <div className="text-[14px] leading-[20px] font-[400]">
                  +976 (11) 123-4567
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-3">
          <div className="text-[14px] leading-[20px] font-[400]">Follow us</div>
          <div className="text-[14px] leading-[20px] font-[400] md:flex md:gap-4">
            <p className="mb-3">Facebook</p>
            <p className="mb-3">Instagram</p>
            <p className="mb-3">Twitter</p>
            <p className="mb-3">Youtube</p>
          </div>
        </div>
      </div>
    </div>
  );
};
