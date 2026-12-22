import Card from "./Card";
// import { resList } from "../utils/mockData";
import { useState, useEffect } from "react";
import Shimmer from "./Shimmer";
import { Link } from "react-router-dom";
import useOnlineStatus from "../utils/useOnlineStatus";
const Body = () => {
  // Local state variable - superpowerful  variable
  const restaurents = useState([]);

  const [listOfRestaurents, setListOfRestaurents] = restaurents;
  const [searchText, setSearchText] = useState("");
  const [filteredRestaurents, setFilteredRestaurents] = useState([]);
  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const response = await fetch(
        "https://namastedev.com/api/v1/listRestaurants",
      );
      const json = await response.json();

      const restaurantData =
        json?.data?.data?.cards[1]?.card?.card?.gridElements?.infoWithStyle
          ?.restaurants;

      setListOfRestaurents(restaurantData);
      setFilteredRestaurents(restaurantData);
    } catch (error) {
      console.log("Error:", error);
    }
  };

  const onlineStatus = useOnlineStatus();
  if (onlineStatus === false) {
    return <h1>Looks! you are not connected to internet. </h1>;
  }
  return listOfRestaurents.length === 0 ? (
    <Shimmer />
  ) : (
    <div className="body">
      <div className="flex">
        <div className="search m-4 p-4">
          <input
            type="input"
            className="border border-solid border-black p-2 rounded-sm"
            name="search-inp"
            placeholder="search food here"
            value={searchText}
            onChange={(e) => {
              const value = e.target.value;
              setSearchText(value);
              if (value.trim() === "") {
                setFilteredRestaurents(listOfRestaurents);
              }
            }}
          />

          <button
            className="px-4 bg-green-100 py-2 m-4 rounded-lg"
            onClick={() => {
              const query = searchText.trim();
              if (query === "") {
                setFilteredRestaurents(listOfRestaurents);
                return;
              }
              const filterdRestaurentCards = listOfRestaurents.filter(
                (restaurent) => restaurent.info.cuisines.includes(query),
              );
              console.log(filterdRestaurentCards);
              setFilteredRestaurents(filterdRestaurentCards);
            }}
          >
            Search
          </button>
        </div>
        <div className="search p-4 flex items-center">
          <button
            className="px-4 py-2 bg-gray-100 rounded-lg"
            onClick={() => {
              const filteredList = listOfRestaurents.filter(
                (restaurent) => restaurent.info.avgRating > 4.2,
              );

              setFilteredRestaurents(filteredList);
            }}
          >
            Top Rated Restaurents
          </button>
        </div>
      </div>
      <div className="flex flex-wrap">
        {filteredRestaurents.map((restaurent) => (
          <Link
            key={restaurent.info.id}
            to={"/restaurents/" + restaurent.info.id}
          >
            <Card resData={restaurent} />
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Body;
