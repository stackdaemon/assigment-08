import React, { useEffect, useState } from "react";

const Installation = () => {
  const [installation, setInstallation] = useState([]);
  useEffect(() => {
    const saveList = JSON.parse(localStorage.getItem("installation"));
    if (Array.isArray(saveList)) {
      setInstallation(saveList);
    } else {
      setInstallation([]);
    }
  }, []);
  return (
    <div className="mt-20 w-11/12 mx-auto">
      {
          installation.map(card =>
           <div className="flex justify-between items-center  bg-white mt-5 p-5 rounded-md">
        <div className="flex gap-3 items-center">
          <figure className="bg-gray-100 p-3 rounded-md"> 
          <img className="w-[80px]" src={card.image} alt="" />

          </figure>
          <div >
            <h2>titel</h2>
            <span>daownload</span>
            <span>review</span>
            <span>sizs</span>
          </div>
        </div>
        <button className="btn">Unstall</button>
      </div>)
      }
    </div>
  );
};

export default Installation;
