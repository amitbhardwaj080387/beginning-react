import logo from "../../assets/images/logo.jpg";
import { useState } from "react";
export const Header = () => {
  const [btnNameReact, setBtnNameReact] = useState("Login");
  console.log("Header called");
  return (
    <div className="head">
      <div className="logo">
        <img src={logo} alt="logo" />
      </div>
      <div className="nav-items">
        <ul>
          <li>Home</li>
          <li>About Us</li>
          <li>Cart</li>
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
