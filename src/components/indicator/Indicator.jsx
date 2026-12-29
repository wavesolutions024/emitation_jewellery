import React from "react";
import "./Indicator.scss";
import pattern from "../../assets/star_line_pattern.png";

const Indicator = ({title}) => {
  return (
    <>
      <div className="indicator">
        <img className="indicator_pattern" src={pattern} alt="" />
        <h2>{title}</h2>
        <img className="indicator_pattern" src={pattern} alt="" />
      </div>
    </>
  );
};

export default Indicator;
