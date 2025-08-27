import React from "react";
import Card from "../atom/Card";

const DashboardCardGrid = () => {
  return (
    <div className="grid grid-cols-2 gap-6 p-6">
      <Card />
      <Card />
      <Card />
      <Card />
    </div>
  );
};

export default DashboardCardGrid;
