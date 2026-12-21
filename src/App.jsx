import React, { use, useEffect, useState } from "react";
import axios from "axios";
const App = () => {
  const [userData, setUserData] = useState([]);
  const [pageNumber, setPageNumber] = useState(1);
  let printUserData = <h3 className="text-xs text-gray-300 font-semibold absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">Loading...</h3>;

  //data fetching by API
  const getData = async () => {
      const response = await axios.get(
        `https://picsum.photos/v2/list?page=${pageNumber}&limit=10`,
      );
      setUserData(response.data);
    };

    //side stack handling
  useEffect(function(){
    getData();
  }, [pageNumber]);

  //photos show logic
  if (userData.length > 0) {
    printUserData = userData.map((elem) => {
      return (
        <div
          key={elem.id}
          className="h-50 w-50 mb-5 rounded">
          <img
            className="h-[90%] w-full object-cover rounded"
            src={`${elem.download_url}`}
            alt=""
          />
          <h3 className="text-gray-100 font-semibold text-[15px]">
            {elem.author}
          </h3>
        </div>
      );
    });
  }


  return (
    <div className="bg-black h-screen w-full py-12 px-10 overflow-auto">
      <div className="text-gray-500 mt-4 flex flex-wrap gap-5 items-center justify-center">
        {printUserData}
      </div>
      <div className="flex justify-center items-center gap-5 mt-5">
        <button
          onClick={() => {
            if (pageNumber > 1) setPageNumber(pageNumber - 1);
          }}
          className={`${pageNumber <= 1 ? `bg-amber-200` : `bg-amber-300 active:scale-95`} py-1 px-6 rounded font-semibold cursor-pointer`}>
          Prev
        </button>
        <h2 className="text-white font-semibold">{pageNumber}</h2>
        <button
          onClick={() => {
            setPageNumber(pageNumber + 1);
          }}
          className="bg-amber-300 py-1 px-6 rounded active:scale-95 font-semibold cursor-pointer">
          Next
        </button>
      </div>
    </div>
  );
};

export default App;
