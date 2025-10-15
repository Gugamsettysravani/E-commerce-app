import React, { useState,useEffect } from 'react'
import { useParams } from 'react-router-dom';
import ShimmerDetails from './ShimmerDetails';
import { useDispatch } from 'react-redux';
import { additem } from '../utils/CartSlice';




const ProductDetails = () => {
  const {proid} = useParams();
  
  // const productDetails = UseProductDetails(proid);
   const dispatch=useDispatch();
   const AddCartHandler = (productDetails) => {
      dispatch(additem(productDetails));
      console.log("item added",productDetails);
  }
 
  const [productDetails,setProductDetails]=useState(null);

  useEffect(()=>{
    fetchProductDetails();
  },[]);
   
  const fetchProductDetails=async()=>{
    const data=await fetch("https://dummyjson.com/products/"+proid);
    const json=await data.json();
    console.log(json);
    setProductDetails(json);
  }

  if(productDetails===null){
    return <ShimmerDetails/>
  }
  const {title, brand, price, stock, rating,thumbnail, description} = productDetails;

return (
    <div className="product-details-container">
      <div className="product-details-card">
        <img className="product-details-img" src={thumbnail} alt={title} />
        <div className="product-details-info">
          <h2>{title}</h2>
          <h3>Brand: {brand}</h3>
          <p className="product-details-desc">{description}</p>
          <h3>Price: ₹{price}</h3>
          <h4>Rating: ⭐ {rating}</h4>
          <h4>Stock: {stock > 0 ? "In Stock" : "Out of Stock"}</h4>
          <button className="buy-btn">Buy Now</button>
          <button className="cart-btn" onClick={()=>AddCartHandler(productDetails)}>Add to Cart</button>
        </div>
      </div>
    </div>
    )
}

export default ProductDetails;