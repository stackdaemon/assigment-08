import React from "react";
import { useParams } from "react-router";
import useCard from "../Hooks/useCard";

const CardsDetails = () => {
  const {id} = useParams();
  const { card } = useCard();
const singleCard =card.find(c=>c.id === Number(id))

  return (
    <div className="mt-20 w-11/12 mx-auto">
      <div className="card card-side bg-base-100 shadow-sm p-3">
  <figure className="bg-gray-100 p-3 rounded-md">
    <img
      src={singleCard.image}
      alt="Movie" />
  </figure>
  <div className=" ml-20">
    <h2 className="  font-semibold text-3xl">{singleCard.title}</h2>
    <p className="font-medium ">Developed by <span className="text-violet-800">{singleCard.companyName}</span></p>
  <hr />
   
    <div className="card-actions justify-start">
      <button className="bg-[#00d390] rounded-md py-2 px-3 text-white text-lg cursor-pointer">Install Now (291 MB)</button>
    </div>
  </div>
</div>
    </div>
  );
};

export default CardsDetails;
