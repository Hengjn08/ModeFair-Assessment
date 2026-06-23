import React from "react";
import MenuBrowser from "../components/MenuBrowser";
import "../styles/MenuBrowserPage.css";

const MenuBrowserPage = () => {
  return (
    <div className="menu-browser-page">
      <div className="header">
        <h1>Menu</h1>
      </div>
      <MenuBrowser />
    </div>
  );
};

export default MenuBrowserPage;
