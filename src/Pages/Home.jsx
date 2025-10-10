import React from "react";
import Banner from "../components/Banner/Banner";
import Hero from "../components/Banner/Banner";

import SixCard from "../Layouts/sixCard";
import useCard from "../Hooks/useCard";
import { Link } from "react-router";
import SkeletonLoader from "./SkeletonLoader";
import Loading from "./Loading";

const Home = () => {
  const { card, error, loading } = useCard();

  const slicData = card.slice(0, 8);

  if (loading) {
    return <Loading></Loading>;
  }
  return (
    <div>
      <title>Hero Apps || Home </title>
      <Banner></Banner>
      <div>
        {/* title  */}
        <div className="text-center my-10 leading-10 px-5">
          <h1 className="md:text-4xl text-2xl font-bold">Trending Apps</h1>
          <p className="text-[#627382] text-sm max-sm:mt-2">
            Explore All Trending Apps on the Market developed by us
          </p>
        </div>

        {/* six card   */}
        {loading ? (
          <SkeletonLoader></SkeletonLoader>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2  md:grid-cols-3 lg:grid-cols-4 w-11/12 mx-auto gap-6 mb-10">
            {slicData.map((item) => (
              <SixCard key={item.id} item={item}></SixCard>
            ))}
          </div>
        )}
        {/* see all btn */}
        <div className="flex justify-center  items-center mb-5">
          <Link to="/apps">
            <button
              to="/app"
              className="  bg-[linear-gradient(125.07deg,rgba(99,46,227,1),rgba(159,98,242,1)_100%)] py-2 px-3 rounded-md cursor-pointer text-white "
            >
              Show All
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Home;
