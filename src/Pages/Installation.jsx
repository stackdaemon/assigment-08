import { Download, Star } from "lucide-react";
import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";

const Installation = () => {
  const [installation, setInstallation] = useState([]);
  console.log(installation)
  const [sortOrder, setSortOrder] = useState("Sort By Size");
 console.log(installation)
  useEffect(() => {
    const saveList = JSON.parse(localStorage.getItem("installation"));
    if (Array.isArray(saveList)) {
      setInstallation(saveList);
    } else {
      setInstallation([]);
    }
  }, []);

const sortItem =(()=>{
     if(sortOrder==='size-asc'){
          return [...installation].sort((a,b)=>a.downloads - b.downloads)
     }
     else if (sortOrder==='size-dasc'){
          return [...installation].sort((a,b)=> b.downloads -a.downloads)
     }
     else{
        return installation
     }
})()

const handleUnstall =(id)=>{
  const existingList = JSON.parse(localStorage.getItem('installation'));
    let updatedList = existingList.filter(c=>c.id !==id )
    setInstallation(updatedList)
    toast("Unstall Successfully !",{
      position:"top-center"
    })
    localStorage.setItem('installation',JSON.stringify(updatedList))
}




  return (
    <div className="mt-20 w-11/12 mx-auto">
      <div className="text-center leading-10 p-16">
        <h1 className="text-4xl font-semibold">Your Installed Apps</h1>
        <p className="text-[#99a3ad]">
          Explore All Trending Apps on the Market developed by us
        </p>
      </div>
      <div className="flex justify-between items-center mb-10">
        <h3 className="text-2xl  font-semibold">
          ( {sortItem.length} ) Apps Found{" "}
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
      {sortItem.map((card) => (
        <div key={card.id} className="flex justify-between items-center  bg-white my-5 p-5 rounded-md">
          <div className="flex gap-3 items-center">
            <figure className="bg-gray-100 p-3 rounded-md">
              <img className="w-[80px]" src={card.image} alt="" />
            </figure>
            <div>
              <h2 className="text-2xl font-semibold">{card.title}</h2>
              <div className="flex gap-4 mt-3">
                <div className="font-bold text-[#00d390] flex text-lg">
                  <span>
                    <Download className="w-5"></Download>
                  </span>
                  <span>{card.downloads} M</span>
                </div>
                <div className="font-bold text-[#ff8811] flex text-lg">
                  <span>
                    <Star className="w-5"></Star>
                  </span>
                  <span>{card.downloads} M</span>
                </div>
                <div className="text-lg font-semibold">
                  <span>{card.size} MB</span>
                </div>
              </div>
            </div>
          </div>
          <button onClick={()=>handleUnstall(card.id)} className="bg-[#00d390] py-2 px-3 rounded-md cursor-pointer text-white font-semibold text-lg">
            Unstall
          </button>
        </div>
      ))}
    </div>
  );
};

export default Installation;
