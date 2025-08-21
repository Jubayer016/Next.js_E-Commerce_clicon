import Image from "next/image";
import Container from "./Container";
import { Button } from "../ui/button";
import { ArrowRightIcon } from "lucide-react";
import { IoMdClose } from "react-icons/io";

const Header = () => {
  return (
    <header className=" relative">
      <div className="header_add bg-[#191C1F]">
        <Container>
          <div className=" flex items-center justify-between">
            <Image
              src="/images/header_add.png"
              alt="header"
              width={160}
              height={143}
            />
            <h3 className=" text-[#FFFFFF] text-sm font-medium flex items-center gap-2">
              Up to{" "}
              <span className="text-[40px] text-[#EBC80C] text-[40px] font-semibold">
                59%
              </span>{" "}
              <span className="text-[#FFFFFF] text-xl font-semibold uppercase">
                off
              </span>
            </h3>
            <Button
              className=" bg-[#EBC80C] text-[#191C1F] hover:bg-[#EBC80C]/90 uppercase
            font-bold text-sm"
            >
              Shop now
              <ArrowRightIcon width={20} height={20} />
            </Button>
          </div>
        </Container>
        <Button className=" bg-[#303639] hover:bg-[#303639]/90 absolute top-2/4 translate-y-[-50%] right-3.5">
          <IoMdClose className=" text-[#FFFFFF] text-2xl cursor-pointer" />
        </Button>
      </div>
    </header>
  );
};

export default Header;
