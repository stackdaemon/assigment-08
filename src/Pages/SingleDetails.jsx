import React, { useState, useEffect } from "react";
import { Link } from "react-router";
import { toast } from "react-toastify";
import download from '../assets/download.png'
import star from '../assets/star.png'
import like from '../assets/like.png'
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const SingleDetails = ({ singleCard }) => {
  const [isInstalled, setIsInstalled] = useState(false);

  useEffect(() => {
    const existingList = JSON.parse(localStorage.getItem("installation"));
    if (Array.isArray(existingList)) {
      const alreadyInstalled = existingList.some((c) => c.id === singleCard.id);
      setIsInstalled(alreadyInstalled);
    }
  }, [singleCard.id]);

  const handleInstall = () => {
    if (isInstalled) return; 

    const existingList = JSON.parse(localStorage.getItem("installation"));
    let updatedList = [];

    if (Array.isArray(existingList)) {
      updatedList = [...existingList, singleCard];
    } else if (existingList) {
      updatedList = [existingList, singleCard];
    } else {
      updatedList = [singleCard];
    }

    localStorage.setItem("installation", JSON.stringify(updatedList));
    setIsInstalled(true); 
    toast.success("✅ App installed successfully!",{
      position:"top-center"
    });
  };

  return (
    <div>
      {/* singleCard details section  */}
      <div className=" flex max-md:flex-col justify-start bg-base-100 shadow-sm p-5">
        <div>
          <figure className="bg-gray-100 p-3 px-10 rounded-md  h-full flex justify-center items-center">
            <div className="w-[220px] h-[220px]">
              <img className=" object-cover  " src={singleCard.image} alt="Movie" />
            </div>
          </figure>
        </div>
        <div className=" w-full">
          <div className=" md:ml-20 max-md:mt-5">
            <h2 className="font-semibold text-3xl">{singleCard.title}</h2>
            <p className="font-medium">
              Developed by
              <span className="text-violet-800"> {singleCard.companyName}</span>
            </p>
            <div className="divider "></div>
            {/* download card */}
            <div className="flex items-center gap-10 mb-5">
              <div className="space-y-3">
                <img src={download} alt="" />
                <p>Downloads</p>
                <p className="text-4xl font-bold ">{singleCard.downloads}M</p>
              </div>
              <div className="space-y-3">
                <img src={star} alt="" />
                <p>Average Ratings</p>
                <p className="text-4xl font-bold ">{singleCard.ratingAvg}</p>
              </div>
              <div className="space-y-3">
                <img src={like} alt="" />
                <p>Total Reviews</p>
                <p className="text-4xl font-bold ">{singleCard.reviews}K</p>
              </div>
            </div>

            <button
              onClick={handleInstall}
              disabled={isInstalled}
              className={`rounded-md py-2 px-3 text-white text-lg cursor-pointer ${
                isInstalled ? "bg-[#009666] cursor-not-allowed" : "bg-[#00d390]"
              }`}
            >
              {isInstalled
                ? "Installed"
                : `Install Now (${singleCard.size} MB)`}
            </button>
          </div>
        </div>
      </div>

      {/* Recharts section */}
      <div className="my-20 px-5">
        <h2 className="text-2xl font-semibold mb-5">Ratings</h2>
        <ResponsiveContainer width="100%" height={400}>
          <BarChart
            data={singleCard.ratings}
            layout="vertical"
            margin={{ top: 20, right: 30, left: 10, bottom: 20 }}
          >
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis type="number" />
            <YAxis dataKey="name" type="category" />
            <Tooltip />
            <Legend />
            <Bar dataKey="count" fill="#ff9800" barSize={30} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Description section */}
      <div className="mb-10">
        <h1 className="text-4xl font-semibold mb-2">Description</h1>
        <p className="text-[#606264] text-justify">{singleCard.description}  </p>
        
      </div>
    </div>
  );
};

export default SingleDetails;
