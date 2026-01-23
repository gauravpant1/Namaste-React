import { useEffect, useState } from "react";
import mockData from "../src/data/mockData.json";

const useRestaurantMenu = (resId) => {
  const [resInfo, setResInfo] = useState(null);

  useEffect(() => {
    const restaurant = mockData.restaurants.find(
      (r) => r.id === parseInt(resId)
    );
    setResInfo(restaurant || null);
  }, [resId]);

  return resInfo;
};

export default useRestaurantMenu;
