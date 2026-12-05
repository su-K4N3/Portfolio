import Navbar from "@/common-components/navbar/Navbar";
import Heading from "./Heading";
import Description from "./Description";
import Designation from "./Designation";
import MiddleNavbar from "@/common-components/navbar/MiddleNavbar";
import LandingPageFooter from "./LandingPageFooter";

const LandingPage = () => {
  return (
    <div className="h-auto w-full flex bg-red-600 p-2">
      <div className="h-full w-full flex flex-col">
        <Navbar />
        <div className="h-auto w-auto mt-10">
          <Description />
        </div>
        <div className="h-auto w-auto mt-10">
          <Heading />
        </div>
        <div className="mt-10">
          <Designation />
        </div>
        <hr className="w-full text-black mt-5" />
        <div className="mt-5">
          <LandingPageFooter />
        </div>
      </div>
    </div>
  );
};

export default LandingPage;
