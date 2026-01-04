// import React from "react";
// import { useParams } from "react-router-dom";

// function ProductDetails({ Data }) {
//   const { id } = useParams();

//   const product = Data.find(
//     (product) => product.id === Number(id)
//   );



//   return (
//     <div className="p-4 rounded bg-gray-200 w-90 ml-50 mt-5"  >
//       <img
//         src={product.photo}
//         alt=""
//         className="h-80 w-80 rounded-2xl"
//       />
//       <h2 >{product.Name}</h2>
//       <p className="text-lg">{product.price}</p>
//       <p className="mt-2">{product.descr}</p>

//       <button
//         onClick={() => alert("Added to cart 🛒")}
        
//      className="bg-black text-white p-2 rounded-2xl mt-5" >
//         Add to Cart
//       </button>
//     </div>
//   );
// }

// export default ProductDetails;
