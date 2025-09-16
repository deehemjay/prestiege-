import React from "react";
import ProgressBar from "react-bootstrap/ProgressBar";

function PBar({ num }) {
  return (
    <ProgressBar
      now={num}
      style={{ height: "8px" }} // control thickness here
      className="custom-progress"
    />
  );
}

export default PBar;
