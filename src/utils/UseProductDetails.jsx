import { useEffect, useState } from "react";

const UseProductDetails = (proid) => {
    const [productDetails,setProductDEtails]=useState(null);
    
      useEffect(()=>{
        fetchProductDetails();
      },[]);
       
      const fetchProductDetails=async()=>{
        const data=await fetch("https://dummyjson.com/products/"+proid);
        const json=await data.json();
        console.log(json);
        setProductDEtails(json);
      }
      return productDetails;
}
export default UseProductDetails;