import React, { useEffect, useState } from "react";
import ResCard from "./ResCard";
// import { prodList } from './constants/ProductList';
import Shimmer from "./Shimmer";
import { Link } from "react-router-dom";
import UseOnlineStatus from '../utils/UseOnlineStatus';
import UserContext from "../utils/UserContext";

const Body = () => {
  const [ProductList, SetProductList] = useState([]);
  const [searchText, SetSearchText] = useState("");
  const [filteredProducts, setFilteredProducts] = useState([]);
 
  useEffect(() => {
    getProductList();
  }, []);

  const getProductList = async () => {
    const data = await fetch("https://dummyjson.com/products");
    const json = await data.json();
    console.log(json);
    SetProductList(json.products);
    SetProductList(json.products);
    setFilteredProducts(json.products);

  };
  const onlineStatus = UseOnlineStatus();
  if(onlineStatus===false){
    return <div className="offline">
      <h1 className="offline-text"> 🔴 You are offline please check your internet connection!!!!</h1>
      </div>
  }
//  const {logginuser,setUser}=useContext(UserContext);
  return ProductList.length === 0 ? (
    <Shimmer />
  ) : (
    <>
    <div>
      <div className="search">
        <input
          className="input"
          type="text"
          placeholder="search items"
          value={searchText}
          onChange={(e) => {
            SetSearchText(e.target.value);
          }}
        />
        <button
          className="btn"
          onClick={() => {
            const fliterProd = ProductList.filter((item) =>
              item.title.toLowerCase().includes(searchText.toLowerCase())
            );
            setFilteredProducts(fliterProd);
          }}
        >
          Search
        </button>

        <button
          className="btn-fliter"
          onClick={() => {
            const fliterList = ProductList.filter((item) => item.rating > 4);
            setFilteredProducts(fliterList);
          }}
        >
          Top Rated Products
        </button>
        {/* <div>
          <label> userName:</label>
          <input  value={logginuser} className="input" onChange={(e)=>{
            setUser(e.target.value);
          }}/>
        </div> */}
      </div>
      <div className="pro-conatiner">
        {filteredProducts.map((item) => (
          <Link
            key={item.id}
            to={`/products/${item.id}`}
            style={{ textDecoration: "none" }}
          >
            <ResCard prodData={item} />
          </Link>

          
        ))}
      </div>
    </div>
    </>
  );
};

export default Body;
