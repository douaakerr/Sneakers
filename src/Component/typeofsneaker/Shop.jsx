import { useState } from "react";
import { data } from "../../data/data";

import photo from "../../assets/dunk.jpeg";
import jordan from "../../assets/jordan.jpeg";
import logo from "../../assets/logo.png";

import Filter from "./Filter";

export default function Shop({ cart, setCart, Cartadd }) {
  const [filter, setFilter] = useState("All");
  const [hovered, setHovered] = useState(null);

  const filteredData =
    filter === "All"
      ? data
      : data.filter((shoe) => shoe.type === filter);

  return (
    <div className="w-full">
      <div className="max-w-7xl mx-auto px-6 py-10">

        {/* FILTER */}
        <div className="grid grid-cols-3 gap-4 mb-10">
          <Filter image={logo} test="All" onClick={() => setFilter("All")} />
          <Filter image={jordan} test="Jordan" onClick={() => setFilter("Jordan")} />
          <Filter image={photo} test="Dunk" onClick={() => setFilter("Dunk")} />
        </div>

        {/* PRODUCTS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {filteredData.map((shoe) => (
            <div
              key={shoe.id}
              onMouseEnter={() => setHovered(shoe.id)}
              onMouseLeave={() => setHovered(null)}
              className="rounded-2xl p-4 bg-white shadow hover:shadow-xl transition-all duration-300 cursor-pointer"
            >
              <div className="overflow-hidden rounded-xl">
                <img
                  src={hovered === shoe.id ? shoe.side : shoe.front}
                  className="w-full h-60 object-cover transition-all duration-500 hover:scale-105"
                  alt={shoe.name}
                />
              </div>

              <h3 className="mt-4 text-lg font-semibold">{shoe.name}</h3>
              <p className="text-gray-500">${shoe.price}</p>

              <button
                onClick={() => Cartadd(shoe)}
                className="mt-4 px-4 py-2 bg-stone-700 text-white rounded hover:bg-stone-600"
              >
                Add to Cart
              </button>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
