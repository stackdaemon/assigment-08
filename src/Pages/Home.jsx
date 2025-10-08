import React from "react";
import Banner from "../components/Banner/Banner";
import Hero from "../components/Banner/Banner";
// import { useLoaderData } from 'react-router';
import SixCard from "../Layouts/sixCard";
import useCard from "../Hooks/useCard";
import { Link } from "react-router";

const Home = () => {
  // const data=useLoaderData()
  const { card, error, loading } = useCard();

  const slicData = card.slice(0, 8);
  return (
    <div>
      <Banner></Banner>
      <div>
          {/* title  */}
        <div className="text-center my-10 leading-10">
          <h1 className="text-4xl font-bold">Trending Apps</h1>
          <p className="text-[#627382]">
            Explore All Trending Apps on the Market developed by us
          </p>
        </div>

        {/* six card   */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 w-11/12 mx-auto gap-6 mb-10">
          {slicData.map((item) => (
            <SixCard key={item.id} item={item}></SixCard>
          ))}
        </div>
        {/* see all btn */}
        <div className="flex justify-center  items-center mb-5">
          <Link to="/app" >
          <button
            to="/app"
            className="  bg-[linear-gradient(125.07deg,rgba(99,46,227,1),rgba(159,98,242,1)_100%)] py-2 px-3 rounded-md cursor-pointer text-white "
          >
            See All Cards
          </button>
        </Link>
        </div>
      </div>
    </div>
  );
};

export default Home;
