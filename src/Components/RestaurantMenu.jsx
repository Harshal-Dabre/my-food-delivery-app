
import Shimmer from "./Shimmer";
import { useParams } from "react-router-dom";
import useRestaurantMenu from "./utils/CustomHooks/useRestaurantMenu";

const RestaurantMenu = () => {
  const { id } = useParams();
  const menuData = useRestaurantMenu(id);

  if (menuData === null) return <Shimmer />;
  const { name, locality } = menuData;
  return (
    <div>
      <div>
        <h4>
          this is restaurant info
        </h4>
        <h2>{name}</h2>
        <h3>{locality}</h3>
      </div>
      <div>Restaurant Menu to be display here</div>
    </div>
  );
};

export default RestaurantMenu;
