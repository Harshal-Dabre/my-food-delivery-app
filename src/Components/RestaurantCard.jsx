import { CON_URL } from "./utils/constants";
import { FALLBACK_IMG } from "./utils/constants";

const RestaurantCard = ({ resData }) => {
  const { name, cloudinaryImageId, cuisines, avgRating, costForTwo, sla } =
    resData.info;

  
  return (
    <div className="restaurant-card">
      <img
        className="restaurant-card-img"
        src={CON_URL + cloudinaryImageId}
        alt=""
        onError={(e) => {
           e.currentTarget.onerror = null;
          e.currentTarget.src = FALLBACK_IMG;

        }}        
      />
      <h2>{name}</h2>
      <p>{avgRating}</p>
      <p>{costForTwo}</p>
      <p>{sla.deliveryTime} min</p>
      <p>{cuisines.join(",")}</p>
    </div>
  );
};

export default RestaurantCard;
