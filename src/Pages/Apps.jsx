import React, { useState } from "react";
import useCard from "../Hooks/useCard";
import SixCard from "../Layouts/sixCard";
import SkeletonLoader from "./SkeletonLoader";

const Apps = () => {
  const { card ,loading} = useCard();

  
  const [search, setSearch] = useState('');
  const cardTrim = search.trim().toLocaleLowerCase();
  const searchedCard = cardTrim
    ? card.filter(c => c.title.toLocaleLowerCase().includes(cardTrim))
    : card;
  return (
    <div className="w-11/12 mx-auto mt-20">
      <div className="flex justify-between items-center py-5 ">
        <h1 className="text-3xl font-semibold">
          ({searchedCard.length}) Apps Found
        </h1>
        {/* search */}
        <label className="input outline-none ">
          <svg
            className="h-[1em] opacity-50"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
          >
            <g
              strokeLinejoin="round"
              strokeLinecap="round"
              strokeWidth="2.5"
              fill="none"
              stroke="currentColor"
            >
              <circle cx="11" cy="11" r="8"></circle>
              <path d="m21 21-4.3-4.3"></path>
            </g>
          </svg>
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            type="search"
            required
            placeholder="Search"
          />
        </label>
        {/* close search */}
      </div>
      {
        loading?<SkeletonLoader count={16}></SkeletonLoader>:<div className="grid  grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4  gap-5 mb-10">
        {searchedCard.map((item) => (
          <SixCard item={item} key={item.id}></SixCard>
        ))}
      </div>
        
      }
    </div>
  );
};

export default Apps;
