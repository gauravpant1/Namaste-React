import { useDispatch } from "react-redux";
import { addItem } from "../../utils/cartSlice";

const ItemsList = ({ items }) => {
  const dispatch = useDispatch();
  const handleAddItem = (item) => {
    dispatch(addItem(item));
  };

  return (
    <div className="divide-y divide-gray-800 px-5">
      {items.map((item) => (
        <div key={item.id} className="text-left py-2 flex  justify-between">
          <div>
            <span>{item.name} </span>
            <span className="font-medium">- Rs.{item.price}</span>
          </div>
          <button
            className="pr-1 w-13 border border-black rounded-lg text-white bg-black cursor-pointer "
            onClick={() => handleAddItem(item)}
          >
            + Add
          </button>
        </div>
      ))}
    </div>
  );
};
export default ItemsList;
