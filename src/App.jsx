import React, { use, useEffect, useState } from "react";
import axios from "axios";
const App = () => {
  const [userData, setUserData] = useState([])
  const getData = async () => {
    const response = await axios.get("https://picsum.photos/v2/list?page=2&limit=100");
    setUserData(response.data);
  };
  let pageHandler = "User not found"
  return (
    <div className="bg-black h-screen w-full p-5">
      <button
        onClick={getData}
        className="text-white bg-green-600 py-2 px-5 rounded cursor-pointer font-semibold active:scale-95">
        Get Data
      </button>
      <div className="text-gray-500 mt-4">
        {pageHandler}
      </div>
    </div>
  );
};

export default App;
