import { useDispatch, useSelector } from "react-redux";
import ItemsList from "./ItemsList";
import { clearCart } from "../../utils/cartSlice";

const Cart = () => {
    const dispatch = useDispatch();
    const cartItems = useSelector((store) => store.cart.items);

    const handleClearCart = () => {
        dispatch(clearCart());
    }

    return (<div className="text-center">
        <h2 className=" m-2 p-2 font-bold  text-2xl"> Cart</h2>
        <button className="m-3 p-3 bg-gray-600 text-white rounded-lg cursor-pointer" onClick={handleClearCart}> Clear Cart</button>
        <div className="w-6/12">
            <ItemsList items={cartItems}/>
        </div>
    </div>)
}

export default Cart;