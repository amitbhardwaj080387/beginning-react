import { useEffect, useState } from "react";
import { RESTAURENT_MENU_API } from "./constants";

const useRestaurentMenu = (resId) => {
  const [resInfo, setResInfo] = useState(null);
  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const data = await fetch(RESTAURENT_MENU_API + resId);
    const restaurents = await data.json();
    setResInfo(restaurents);
  };

  return resInfo;
};

export default useRestaurentMenu;
