import Card from "./Card";
// import { resList } from "../utils/mockData";
import { useState, useEffect } from "react";
import Shimmer from "./Shimmer";
const Body = () => {
  // Local state variable - superpowerful  variable
  const restaurents = useState([]);

  const [listOfRestaurents, setListOfRestaurents] = restaurents;
  const [searchText, setSearchText] = useState("");
  const [filteredRestaurents, setFilteredRestaurents] = useState([]);
  useEffect(() => {
    fetchData();
  }, []);
  console.log("body render");
  const fetchData = async () => {
    try {
      const response = await fetch(
        "https://namastedev.com/api/v1/listRestaurants",
      );
      const json = await response.json();

      const restaurantData =
        json.data.data.cards[1]?.card?.card?.gridElements?.infoWithStyle
          ?.restaurants;
      console.log(restaurantData);
      setListOfRestaurents(restaurantData);
      setFilteredRestaurents(restaurantData);
    } catch (error) {
      console.log("Error:", error);
    }
  };

  return listOfRestaurents.length === 0 ? (
    <Shimmer />
  ) : (
    <div className="body">
      <div className="filter">
        <div className="search-bar">
          <input
            type="input"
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
            className="search-btn"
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
        <button
          className="filter-btn"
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
      <div className="card-container">
        {filteredRestaurents.map((restaurent, index) => (
          <Card resData={restaurent} key={index} />
        ))}
      </div>
    </div>
  );
};

export default Body;
