import { useState } from "react";
import ItemsList from "./components/ItemsList";

const RestaurantCategory = ({ data, showItems, onClick}) => {

  return (
    <div>
      <div className=" w-6/12 my-3 mx-auto py-3 border border-gray-500 rounded-2xl bg-gray-100  shadow-lg ">
        <div className="flex justify-between  cursor-pointer " onClick={onClick}>
          <span
            className="pl-5 font-medium"
            
          >
            {data.title}({data.items.length})
          </span>
          <span className="pr-5">⬇️</span>
        </div>

        {showItems && <ItemsList items={data.items} />}
      </div>
    </div>
  );
};

export default RestaurantCategory;
