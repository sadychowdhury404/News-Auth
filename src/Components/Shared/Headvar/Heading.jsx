import React from "react";
import logo from "../../../../public/Images/logo.png"
import moment from "moment/moment";

function Heading() {
  return (
    <>
      <div className="flex justify-center flex-col items-center mt-10 gap-4 lg:text-lg text-lg">
        <img src={logo} alt="" className="sm:w-[50%] w-[70%]" />
        <p> Journalism Without Fear or Favour</p>
        <p>{moment().format('LLLL')}</p>
      </div>
    </>
  );
}

export default Heading;
