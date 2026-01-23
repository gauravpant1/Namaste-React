import RestaurantCard, { withRecommendation } from "./RestaurantCard";
import { useState, useEffect, useContext } from "react";
import Shimmer from "./Shimmer";
import { API } from "../../utils/constants";
import { Link } from "react-router-dom";
import useOnlineStatus from "../../utils/useOnlineStatus";
import UserContext from "../../utils/UserContext";

const Body = () => {
  const [listOfRes, setListOfRes] = useState([]);
  const [filteredList, setFilteredList] = useState([]);
  const [searchText, setSearchText] = useState("");

  const RestaurantCardRecommended = withRecommendation(RestaurantCard);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const data = await fetch(API);
    const json = await data.json();

   
    const restaurants =
      json?.data?.cards
        ?.find(
          (card) =>
            card?.card?.card?.gridElements?.infoWithStyle?.restaurants
        )
        ?.card?.card?.gridElements?.infoWithStyle?.restaurants || [];

    setListOfRes(restaurants);
    setFilteredList(restaurants);
  };

  const onlineStatus = useOnlineStatus();
  if (!onlineStatus) {
    return (
      <div>
        <h1>You are Offline!!!</h1>
        <h2>Please Check your internet connection</h2>
      </div>
    );
  }

  const { setUserName, loggedInUser } = useContext(UserContext);

  return listOfRes.length === 0 ? (
    <Shimmer />
  ) : (
    <div className="body">
      <div className="filter">
        <div className="flex items-center">
          <input
            type="text"
            className="px-3 py-1 mx-1.5 border border-gray-400 rounded-full"
            placeholder="Search restaurants"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
          />
          <button
            className="w-20 py-0.5 m-1 bg-black text-white rounded-full cursor-pointer"
            onClick={() => {
              const filteredRes = listOfRes.filter((res) =>
                res.info.name
                  .toLowerCase()
                  .includes(searchText.toLowerCase())
              );
              setFilteredList(filteredRes);
            }}
          >
            Search
          </button>
        </div>

        <button
          className="px-2 py-1 m-2 border rounded-full bg-green-100 cursor-pointer"
          onClick={() => {
            const topRated = listOfRes.filter(
              (res) => res.info.avgRating > 4.3
            );
            setFilteredList(topRated);
          }}
        >
          Top rated Restaurants
        </button>

        <label>Username:</label>
        <input
          className="mx-2 px-2 py-1 border border-black rounded-full"
          value={loggedInUser}
          placeholder="Type your username"
          onChange={(e) => setUserName(e.target.value)}
        />
      </div>

      <div className="flex flex-wrap">
        {filteredList.length === 0 ? (
          <h3>NO SEARCH RESULTS...</h3>
        ) : (
          filteredList.map((restaurant) => (
            <Link
              key={restaurant.info.id}
              to={"/restaurants/" + restaurant.info.id}
            >
              {restaurant.info.avgRating > 4.5 ? (
                <RestaurantCardRecommended resData={restaurant} />
              ) : (
                <RestaurantCard resData={restaurant} />
              )}
            </Link>
          ))
        )}
      </div>
    </div>
  );
};

export default Body;
