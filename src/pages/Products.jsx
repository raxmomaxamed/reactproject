import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { addTocart } from "../Redux/reducer/Cart";
import { useDispatch } from "react-redux";
function Products({ Data }) {
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  const Dispatch = useDispatch(); 

  const filteredData = Data.filter((product) =>
    product.Name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <input
        type="text"
        placeholder="Search Products..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="border p-2 mb-6 w-50 rounded-2xl mt-5 ml-6"
      />

      <div className="grid grid-cols-4 gap-6 p-10">
        {filteredData.map((product) => (
          <div key={product.id} className="p-4 rounded bg-gray-200">
            <img
              src={product.photo}
              alt=""
              className="h-60 w-60 rounded-2xl"
            />
            <h2>{product.Name}</h2>
            <p>{product.price}</p>
            <p>{product.descr}</p>

           {/* <Link to={`/products/${product.id}`}> */}
           {/* </Link> */}
         
            <button onClick={()=>Dispatch(addTocart(product))} className="bg-black text-white p-2 rounded-2xl mt-2"> Add to Cart </button>
          </div>
        ))}
      </div>
    </>
  );
}

export default Products;
