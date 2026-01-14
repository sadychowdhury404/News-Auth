import moment from "moment/moment";
import card from "../../../public/Images/img.png";

function Card() {
  return (
    <>
    <div className="mt-12 space-y-12">

      <div className=" space-y-2">
        <img src={card} alt="" />
        <p className="text-lg font-bold">Bayern Slams Authorities Over Flight Delay to Club World Cup</p>
        <span className="flex justify-between">
            <p>Sports</p>
            <p>{moment().format('ll')}</p>
        </span>
      </div>
      <div className=" space-y-2">
        <img src={card} alt="" />
        <p className="text-lg font-bold">Bayern Slams Authorities Over Flight Delay to Club World Cup</p>
        <span className="flex justify-between">
            <p>Sports</p>
            <p>{moment().format('ll')}</p>
        </span>
      </div>
      <div className=" space-y-2">
        <img src={card} alt="" />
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
