import {CDN_URL} from "../../utils/constants"

const RestaurantCard = (props) => {
   const {resData} = props;
    const {
        cloudinaryImageId,
        id,
        name,
        cuisines,
        avgRating,
        sla,
        costForTwo
    } = resData?.info;


    return (
        <div className ="flex flex-col space-y-0.5 m-2 p-2 w-52 `h-425px` border-gray-100 rounded-2xl hover:scale-105 transition hover: bg-gray-100 ">
            <img  className = "w-full h-45 rounded-2xl items-center" alt="food image" src={ CDN_URL + cloudinaryImageId}></img>
            <h3 className="font-medium py-2">{name}</h3>
            {/* <h3>{resData.info.id}</h3>  */}
            <h4 className="p-0.5">{cuisines.join(", ")}</h4>
            <h4 className="p-0.5">{avgRating} stars</h4>
            <h4 className="p-0.5"> {costForTwo}</h4>
            <h4 className="p-0.5">{sla.deliveryTime} minutes</h4>

        </div>
    );
};

  export const withRecommendation = (RestaurantCard) => {
    return (props) => {
        return <div className="relative m-2">
            <label className = "absolute bg-black text-white rounded-2xl px-2 z-20">Recommended</label>
            <RestaurantCard {...props}/>
        </div>
    }
 }

export default RestaurantCard;