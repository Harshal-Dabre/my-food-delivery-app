import { useEffect, useState } from "react";
import RestaurantCard from "./RestaurantCard";
import Shimmer from "./Shimmer";
import { Link } from "react-router-dom";

import { RESTAURANTS } from "./utils/constants";
const Body = () => {
  const [data, setData] = useState([]);
  const [searchText, setSearchText] = useState("");
  const [filteredRes, setFilteredRes] = useState([]);
  //   console.log("search text", searchText);

  const filterRestaurantList = () => {
    const filteredList = data.filter((res) =>
      res.info.name.toLowerCase().includes(searchText.toLowerCase())
    );

    setFilteredRes(filteredList);
    console.log("filtered list", filteredList);

    setSearchText("");
  };

  const showtopRestaurants = () => {
    const topRestaurants = data.filter((res) => res.info.avgRating > 4.5);
    setFilteredRes(topRestaurants);
  };

  const fetchData = async () => {
    const data = await fetch(RESTAURANTS);
    const json = await data.json();
    // console.log("data = ", json)
    // console.log("Newdata = ", json?.data?.data?.cards[1]?.card?.card?.gridElements?.infoWithStyle?.restaurants)
    setData(
      // json?.data?.cards[4]?.card?.card?.gridElements?.infoWithStyle?.restaurants
      json?.data?.data?.cards[1]?.card?.card?.gridElements?.infoWithStyle
        ?.restaurants
    );
    setFilteredRes(
      // json?.data?.cards[4]?.card?.card?.gridElements?.infoWithStyle?.restaurants
      json?.data?.data?.cards[1]?.card?.card?.gridElements?.infoWithStyle
        ?.restaurants
    );
    // console.log(
    //   json?.data?.cards[4]?.card?.card?.gridElements?.infoWithStyle?.restaurants
    // );
  };
  // fetchData()
  useEffect(() => {
    fetchData();
   
  }, []);

  //   if (filteredRes == 0) {
  //     return <div>shimmer ui</div>;
  //   }

  return (
    <>
      {filteredRes.length === 0 ? (
        <div>
          <Shimmer />
        </div>
      ) : (
        <div>
          <div>
            <div>
              <input
                type="text"
                placeholder="search"
                value={searchText}
                onChange={(e) => {
                  setSearchText(e.target.value);
                }}
              />
              <button onClick={filterRestaurantList}>Search</button>
              <button
                onClick={() => {
                  setFilteredRes(data);
                }}
              >
                Reset
              </button>
              <button onClick={showtopRestaurants}>Top rated restaurant</button>
            </div>
          </div>
          <div className="restaurants">
            {filteredRes.map((reslist) => (
              <Link to={"/restaurant/" + reslist.info.id} key={reslist.info.id}>
                <RestaurantCard resData={reslist} />
              </Link>
            ))}
          </div>
        </div>
      )}
    </>
  );
};

export default Body;
