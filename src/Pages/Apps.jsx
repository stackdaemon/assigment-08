
import React, { useEffect, useState } from "react";
import useCard from "../Hooks/useCard";
import SixCard from "../Layouts/sixCard";
import SkeletonLoader from "./SkeletonLoader";
import NotFound from "./NotFound";
import Loading from "./Loading";

const Apps = () => {
  const { card, loading, } = useCard();

  const [search, setSearch] = useState("");
   const [filteredCard, setFilteredCard] = useState([]);
   const [searchLoading, setSearchLoading] = useState(false)

useEffect(() => {
    if (!loading && card?.length > 0) {
      setFilteredCard(card);
    }
  }, [card, loading]);

 useEffect(() => {
    const typingText = search.trim().toLocaleLowerCase();

    if (typingText === "") {
      setFilteredCard(card);
      setSearchLoading(false); 
      return;
    }

    setSearchLoading(true); 

    const timeout = setTimeout(() => {
      const results = card.filter((c) =>
        c.title.toLocaleLowerCase().includes(typingText)
      );
      setFilteredCard(results);
      setSearchLoading(false);
    },600); 

    return () => clearTimeout(timeout);
  }, [search, card]);

if(loading){
  return <Loading></Loading>
}



  return (
     
    <div className="w-11/12 mx-auto mt-20">
      <title>Hero Apps || Apps</title>
       <div className="text-center leading-10 md:p-16 p-4 ">
        <h1 className="md:text-4xl text-3xl font-semibold">Our All Applications</h1>
        <p className="text-[#99a3ad] max-sm:text-sm max-sm:mt-1">
         Explore All Apps on the Market developed by us. We code for Millions
        </p>
      </div>
      <div className="flex max-sm:flex-col-reverse gap-5 justify-between items-center sm:py-5 py-3 md:py-10 px-3">
        <h1 className="text-3xl max-sm:text-lg font-semibold">
          ({filteredCard.length}) Apps Found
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

      {loading || searchLoading ? ( 
        <SkeletonLoader count={filteredCard.length || 16} />
      ) : filteredCard.length === 0 ? ( 
        <NotFound />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 mb-10">
          {filteredCard.map((item) => (
            <SixCard item={item} key={item.id} />
          ))}
        </div>
      )}
    </div>
  );

}
export default Apps;
