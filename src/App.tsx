import React from "react";
import ProductCard from "./components/ProductCard";

const App = () => {
  return (
    <div>
      <div className="bg-indigo-400 m-5 grid grid-cols-4 gap-4 p-2 rounded-b-md">
        <ProductCard />
        <ProductCard />
        <ProductCard />
        <ProductCard />
      </div>
    </div>
  );
};

export default App;
