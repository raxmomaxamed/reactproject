import { Link } from "react-router-dom";
import { BsCart } from "react-icons/bs"; 
import { useSelector } from "react-redux";

function Header() {

  const cartValue=useSelector((state)=>state.productCart.cartItems);


  return (
    <>
    <div className="flex justify-between  bg-black text-white p-5">
      <h1 className="text-xl font-bold">E-COMMERCE</h1>

      <ul className="flex gap-10">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/products">Products</Link></li>
      </ul>

      <Link to="/cart" className="flex items-center gap-1">
        <BsCart className="text-3xl" />
        <span>{cartValue.length}</span>
      </Link>
    </div>
    </>
  );
}

export default Header;
