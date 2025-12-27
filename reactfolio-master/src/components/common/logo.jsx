import React from "react";
import { Link } from "react-router-dom";
import "./styles/logo.css";

const Logo = ({ width = 80, link = true }) => {
  const imageElement = <img src="/logo.png" alt="logo" className="logo" width={width} />;

  return link ? <Link to="/">{imageElement}</Link> : imageElement;
};

export default Logo;
