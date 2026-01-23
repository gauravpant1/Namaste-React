import useRestaurantMenu from "../../utils/useRestaurantMenu";
import { useParams } from "react-router-dom";
import RestaurantCategory from "../RestaurantCategory";
import { useState } from "react";

const RestaurantMenu = () => {
  const { resId } = useParams();
  const resInfo = useRestaurantMenu(resId);

  const [showIndex, setShowIndex] = useState(null);



  if (!resInfo) return <h2>Loading...</h2>;

  const { name, cuisine, costForTwo, deliveryTime, menu } = resInfo;

  return (
    <div className="text-center">
      <h1 className="py-3 font-bold text-2xl">{name}</h1>
      <h2 className="text-xl">
        {cuisine.join(", ")} - Rs.{costForTwo} for two
      </h2>

      {menu.map((category, index) => (
        <RestaurantCategory
          key={category.title}
          data={category}
          showItems={index === showIndex && true}
          onClick={() => setShowIndex(index === showIndex ? null : index)}
        />
      ))}
    </div>
  );
};

export default RestaurantMenu;
