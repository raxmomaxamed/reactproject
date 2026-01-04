import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { removeFromCart } from "../Redux/reducer/Cart";

function Cart() {
  const dispatch = useDispatch();
  const handleremove = (itemIndex) => {
    dispatch(removeFromCart(itemIndex));
  };

  const cartValue = useSelector(
    (state) => state.productCart?.cartItems || []
  );

  const total = cartValue.reduce(
    (sum, item) => sum + parseFloat(item.price.replace("$", "")),
    0
  );
  // const totalprice  = cartValue.reduce((total, item) => total + item.price, 0);

  return (
    <>
      <h1 className="text-amber-900 text-center mt-10">Cart Page</h1>

      {cartValue.map((product, index) => (
        <div
          key={product.id}
          className="flex gap-40 border border-black w-225 h-112.5 mt-10 ml-30 rounded-2xl"
        >
          <img
            className="w-100 h-100 mt-10 ml-5"
            src={product.photo}
            alt=""
          />

          <div className="flex mt-40 gap-10">
            <h1>{product.Name}</h1>
            <p>{product.price}</p>

            <button
              onClick={() => handleremove(index)}
              className="bg-red-500 text-white px-2 w-20 rounded-2xl h-10"
            >
              Remove
            </button>
          </div>
        </div>
      ))}

      <div className="w-250 mt-5 ml-30">
        <hr />
        <h1 className="mt-4 text-2xl">Total:${total}</h1>
      </div>
    </>
  );
}

export default Cart;
