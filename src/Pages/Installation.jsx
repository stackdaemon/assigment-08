import { Download, Star } from "lucide-react";
import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import useCard from "../Hooks/useCard";
import Loading from "./Loading";

const Installation = () => {
  const { card, loading } = useCard();
  const [installation, setInstallation] = useState([]);

  const [sortOrder, setSortOrder] = useState("Sort By Size");

  useEffect(() => {
    const saveList = JSON.parse(localStorage.getItem("installation"));
    if (Array.isArray(saveList)) {
      setInstallation(saveList);
    } else {
      setInstallation([]);
    }
  }, []);

  const sortItem = (() => {
    if (sortOrder === "size-asc") {
      return [...installation].sort((a, b) => a.downloads - b.downloads);
    } else if (sortOrder === "size-dasc") {
      return [...installation].sort((a, b) => b.downloads - a.downloads);
    } else {
      return installation;
    }
  })();

  const handleUnstall = (id) => {
    const existingList = JSON.parse(localStorage.getItem("installation"));
    let updatedList = existingList.filter((c) => c.id !== id);
    let unstallApp = installation.find((install) => (install.id = id));
    setInstallation(updatedList);
    toast(`🗑️ ${unstallApp.title} Unstall Successfully `);
    localStorage.setItem("installation", JSON.stringify(updatedList));
  };

  if (loading) {
    return <Loading></Loading>;
  }
// if(sortItem.length===0){
//   return <p>No app yet</p>
// }
  return (
    <div className="mt-20 w-11/12 mx-auto">
      <title>Hero Apps || Installation</title>
      <div className="text-center leading-10 md:p-16 p-4 ">
        <h1 className="md:text-4xl text-3xl font-semibold">
          Your Installed Apps
        </h1>
        <p className="text-[#99a3ad] max-sm:text-sm max-sm:mt-1">
          Explore All Trending Apps on the Market developed by us
        </p>
      </div>
      <div className="flex justify-between items-center max-sm:flex-col-reverse md:mb-10 mb-5 px-3">
        <h3 className="md:text-2xl max-sm:mt-2 font-semibold">
          ( {sortItem.length} ) Apps Found
        </h3>
        <label className="form-control w-full max-w-xs">
          <select
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
            id=""
            className="border py-2 px-3 rounded-md border-gray-300 select select-bordered "
          >
            <option value="none">Sort By Size</option>
            <option value="size-asc">Low -&gt; High</option>
            <option value="size-dasc">High -&gt; Low</option>
          </select>
        </label>
      </div>
      {
        sortItem.length===0?
        <p className="text-center text-2xl text-gray-400 mb-5"> You have No app installed !</p>:
      
      sortItem.map((card) => (
        <div
          key={card.id}
          className="flex justify-between items-center  bg-white my-5 md:p-5 rounded-md p-3"
        >
          <div className="flex gap-3 items-center">
            <figure className="bg-gray-100 p-3 rounded-md">
              <img className="md:w-[80px] w-[50px] " src={card.image} alt="" />
            </figure>
            <div>
              <h2 className="md:text-2xl text-lg font-semibold">
                {card.title}
              </h2>
              <div className="flex md:gap-4 gap-2 mt-3">
                <div className="font-bold text-[#00d390] flex md:text-lg text-sm  items-center">
                  <span>
                    <Download className="md:w-5 w-3"></Download>
                  </span>
                  <span>{card.downloads} M</span>
                </div>
                <div className="font-bold text-[#ff8811] flex md:text-lg  text-sm items-center">
                  <span>
                    <Star className="md:w-5 w-3"></Star>
                  </span>
                  <span>{card.downloads} M</span>
                </div>
                <div className="md:text-lg   text-sm font-semibold">
                  <span>{card.size} MB</span>
                </div>
              </div>
            </div>
          </div>
          <button
            onClick={() => handleUnstall(card.id)}
            className="bg-[#00d390] py-2 md:px-3  px-2 rounded-md cursor-pointer text-white font-semibold md:text-lg"
          >
            Unstall
          </button>
        </div>
      ))}
    </div>
  );
};

export default Installation;
