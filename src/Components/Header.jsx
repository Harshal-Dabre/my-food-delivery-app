import {Link } from "react-router-dom";

const Header = () => {
  return (
    <div className="header">
      <div>
        <img
          className="logo-img"
          src="https://static.vecteezy.com/system/resources/previews/053/762/082/non_2x/food-delivery-catering-fast-food-logo-icon-free-vector.jpg"
          alt=""
        />
      </div>
      <div>
        <ul className="header-nav">
          <li>Home</li>
          <Link to="/Aboutus">About us</Link>
          <li>About us</li>
          <li>Contact us</li>
          <li>Cart</li>
        </ul>
      </div>
    </div>
  );
};

export default Header;
