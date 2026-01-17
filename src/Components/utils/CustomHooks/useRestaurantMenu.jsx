import { useEffect, useState } from "react";
import { MENU } from "../constants";

const useRestaurantMenu = (id) => {
  const [menuData, setMenuData] = useState(null);
  useEffect(() => {
    fetchMenu();
  }, []);
  const fetchMenu = async () => {
    const data = await fetch(
      MENU + id
    );
    const json = await data.json();
    // console.log("Data", json);
    setMenuData(json?.data?.cards[2].card.card.info);
    // console.log("Menu data", json?.data?.cards[2].card.card.info);
    // console.log(menuData);
  };
  return menuData;
};

export default useRestaurantMenu;
