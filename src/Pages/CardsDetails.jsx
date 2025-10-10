import React from "react";
import { useParams } from "react-router";
import useCard from "../Hooks/useCard";
import SingleDetails from "./SingleDetails";
import NotFound from "./NotFound";


const CardsDetails = () => {
  const { id } = useParams();
  const { card, loading } = useCard();
  if (loading) return <p>loding....</p>;
  const singleCard = card.find((c) => c.id === Number(id));
  if(!singleCard){
    return <NotFound ></NotFound>
  }

  return (
    <div className="mt-20 w-11/12 mx-auto">
      <SingleDetails   singleCard={singleCard}></SingleDetails>

    </div>
  );
};

export default CardsDetails;
