import React from "react";
import { useParams } from "react-router";
import useCard from "../Hooks/useCard";
import SingleDetails from "./SingleDetails";
import Chart from "./Chart";

const CardsDetails = () => {
  const { id } = useParams();
  const { card, loading } = useCard();
  if (loading) return <p>loding....</p>;
  const singleCard = card.find((c) => c.id === Number(id));

  return (
    <div className="mt-20 w-11/12 mx-auto">
      <SingleDetails   singleCard={singleCard}></SingleDetails>
      <Chart></Chart>
    </div>
  );
};

export default CardsDetails;
