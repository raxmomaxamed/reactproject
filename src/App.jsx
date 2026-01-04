import Home from "./pages/Home";
import Header from "./pages/Header";
import Products from "./pages/Products";
// import ProductDetails from "./pages/ProductDetails";
import Cart from "./pages/Cart";
import { Routes, Route } from "react-router-dom";

function App() {
  const Data = [
    {
      id: 1,
      photo: "https://i.pinimg.com/736x/67/73/29/677329a6828e967aed71eb2e67c90e6d.jpg",
      Name: "Laptop",
      price: "$500",
      descr: "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Molestias, possimus"
    },
    {
      id: 2,
      photo: "https://i.pinimg.com/736x/64/c8/97/64c8979b1089c3d8188500dcdb105f62.jpg",
      Name: "Apple",
      price: "$800",
      descr: "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Molestias, possimus."
    },
    {
      id: 3,
      photo: "https://i.pinimg.com/736x/af/2e/5a/af2e5a990a7fbcd450fe46f24d8aaddc.jpg",
      Name: "Apple Watch",
      price: "$300",
      descr: "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Molestias, possimus"
    },
    {
      id: 4,
      photo: "https://i.pinimg.com/736x/9b/39/fb/9b39fb56a844ceab1fe852f7a26941a6.jpg",
      Name: "Headphones",
      price: "$500",
      descr: "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Molestias, possimus"
    },
    {
      id: 5,
      photo: "https://i.pinimg.com/736x/13/27/d3/1327d301d20932bba69ebbf57528652e.jpg",
      Name: "Laptop 2",
      price: "$600",
      descr: "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Molestias, possimus"
    },
    {
      id: 6,
      photo: "https://i.pinimg.com/736x/d6/07/50/d607507907861d05553c8d80b2bf8b1b.jpg",
      Name: "Apple 2",
      price: "$900",
      descr: "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Molestias, possimus"
    },
    {
      id: 7,
      photo: "https://i.pinimg.com/736x/d5/38/d1/d538d17b7b6ea2130ceb006c4e117ed8.jpg",
      Name: "Watch 2",
      price: "$350",
      descr: "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Molestias, possimus"
    },
    {
      id: 8,
      photo: "https://i.pinimg.com/736x/e7/c9/cf/e7c9cfdee9b545ba46746102ef801f04.jpg",
      Name: "iPhone 13",
      price: "$1000",
      descr: "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Molestias, possimus"
    }
  ];

  return (
    <>
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products Data={Data} />} />
        {/* <Route path="/products/:id" element={<ProductDetails Data={Data} />}/>   */}
        <Route path="/cart" element={<Cart />} />   
        </Routes>
    </>
  );
}

export default App;
