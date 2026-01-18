import moment from "moment/moment";
import card from "../../../public/Images/img.png";
import { PiFirstAidKit } from "react-icons/pi";

function Card() {
  return (
    <>
    <div className="mt-12 space-y-6 md:px-0 mb-10 md:mb-0 px-4 ">

      <div className=" space-y-2">
        <img className="w-full"  src={card} alt="" />
        <p className="text-lg font-bold">Bayern Slams Authorities Over Flight Delay to Club World Cup</p>
        <span className="flex justify-between">
            <p>Sports</p>
            <p>{moment().format('ll')}</p>
        </span>
      </div>


{/* <div className="px-1 space-y-3">
        <img src={card} className="rounded-sm" alt="" />
        <p className="font-bold">Bayern Slams Authorities Over Flight Delay to Club World Cup</p>
        <span className="flex items-center justify-between">
          <span className="flex items-center gap-1">
            <p>Sports</p>
            <p><PiFirstAidKit/></p>
          </span>
            <p>{moment().format('ll')}</p>
        </span>
    </div> */}





      <div className=" space-y-2">
        <img className="w-full" src={card} alt="" />
        <p className="text-lg font-bold">Bayern Slams Authorities Over Flight Delay to Club World Cup</p>
        <span className="flex justify-between">
            <p>Sports</p>
            <p>{moment().format('ll')}</p>
        </span>
      </div>
      <div className=" space-y-2">
        <img className="w-full " src={card} alt="" />
        <p className="text-lg font-bold">Bayern Slams Authorities Over Flight Delay to Club World Cup</p>
        <span className="flex justify-between">
            <p>Sports</p>
            <p>{moment().format('ll')}</p>
        </span>
      </div>

    </div>
    </>
  );
}

export default Card;
