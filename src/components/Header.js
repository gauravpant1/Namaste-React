import { LOGO_URL} from "../../utils/constants"
import { useState, useContext} from "react";
import { Link } from "react-router-dom";
import useOnlineStatus from "../../utils/useOnlineStatus"
import UserContext from "../../utils/UserContext";
import { cartLogo } from "../../utils/constants";
import {useSelector} from "react-redux";


const Header = () => {

    const [btnName, setBtnName] = useState("Login");
    const onlineStatus = useOnlineStatus();

    const {loggedInUser} = useContext(UserContext);

    const cartItems = useSelector((store) => store.cart.items);
    console.log(cartItems);
   

    return (
        <div className = "flex h-25 items-center shadow-2xs font-normal text-xl">
            <div className = "mt-2">
                <img className = "w-40" src ={LOGO_URL} ></img>
            </div>

            <div className ="flex p-1 m-2 ml-auto ">
                <ul className="flex px-7 items-center space-x-6 ">
                    <li className="px-3  hover:text-gray-300 transition-all hover:text-2xl  duration-200 cursor-pointer">Status {onlineStatus? "🟢" : "🍎"}</li>
                    <li className="px-3 hover:text-gray-300  transition-all hover:text-2xl  duration-200"><Link to="/" >Home</Link></li>
                    <li className="px-3  hover:text-gray-300 transition-all  hover:text-2xl  duration-200"><Link to="/about">About Us</Link></li>
                    <li className="px-3  hover:text-gray-300 transition-all  hover:text-2xl  duration-200"><Link to="/contact">Contact Us</Link></li>
                    <li className="px-3  hover:text-gray-300 transition-all  hover:text-2xl  duration-200"><Link to= "/grocery"> Grocery </Link></li>
                     <li className="relative">
                        <Link to= "/cart"><img className= "w-12 h-10 " src={cartLogo}></img> </Link>
                        <span className="absolute -top-1 -right-2 font-bold"> {cartItems.length} </span>
                    </li>
                    <button className="login-btn" onClick={()=> btnName === "Login" ? setBtnName("Logout") : setBtnName("Login")}> {btnName}</button>
                    <li className= "font-bold">{loggedInUser}</li>
                </ul>
            </div>
        </div>
    )
};

export default Header;