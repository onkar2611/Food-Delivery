import React from "react";
import "./Header.css";

const Header = () => {
  return (
    <div className="header">
      <div className="header-contents">
        <h2>Order your favorite food heare</h2>
        <p>
          Choose from a diverse menu featuring delectable dishes crafted with
          the finest ingredients.
        </p>
        <button>View Menu</button>
      </div>
    </div>
  );
};

export default Header;
