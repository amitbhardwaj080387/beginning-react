// import logo from "../../assets/images/logo.jpg";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import useOnlineStatus from "../utils/useOnlineStatus";
export const Header = () => {
  const [btnNameReact, setBtnNameReact] = useState("Login");
  console.log("Header called");
  useEffect(() => {
    console.log("useEffect called in header");
  }, []);
  const onlineStatus = useOnlineStatus();
  return (
    <div className="flex justify-between bg-pink-100 shadow-lg">
      <div className="logo">
        <img className="w-48" src="/assets/images/logo.jpg" alt="logo" />
      </div>
      <div className="flex items-center">
        <ul className="flex p-4 m-4 font-medium">
          <li className="px-4">Online Status: {onlineStatus ? "✅" : "🔴"}</li>
          <li className="px-4 hover:text-blue-400">
            <Link to="/">Home</Link>
          </li>
          <li className="px-4 hover:text-blue-400">
            <Link to="/about">About Us</Link>
          </li>
          <li className="px-4 hover:text-blue-400">
            <Link to="/grocery">Grocery</Link>
          </li>
          <li className="px-4 hover:text-blue-400">Cart</li>
          <button
            className="login"
            onClick={() => {
              btnNameReact == "Login"
                ? setBtnNameReact("Logout")
                : setBtnNameReact("Login");
            }}
          >
            {btnNameReact}
          </button>
        </ul>
      </div>
    </div>
  );
};
