import { Download, Star } from "lucide-react";
import React from "react";
import { Link } from "react-router";

const SixCard = ({ item }) => {

  return (
  <Link to={`/cardsDetails/${item.id}`}>
    <div  className="card bg-base-100  shadow-sm w-full hover:scale-102  transition duration-5 p-3 cursor-pointer ">
      <figure className="bg-gray-100 p-4 rounded-md">
        <img
      className="w-full h-[220px] object-contain "
          src={item.image}
          alt="Shoes"
        />
      </figure>
      <div className="card-body">
        <h2 className="card-title">{item.title}</h2>

        <div className="card-actions justify-between">
          <div className="bg-[#f1f5e8] py-1 px-3 text-[#09d493] flex gap-1">
            <span>
              <Download className="w-5"/>
            </span>
            <span className="font-semibold ">{item.downloads} M</span>
          </div>
          <div className="bg-[#fff0e1] text-[#ff8811] py-1 px-3 flex items-center gap-1">
            <span>    <Star className="w-[18px]"/></span>
            <span  className="font-semibold ">{item.ratingAvg}</span>
          </div>
        </div>
      </div>
    </div>
  </Link>
  );
};

export default SixCard;
