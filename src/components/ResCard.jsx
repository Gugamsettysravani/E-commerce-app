import React from 'react'
import Body from './Body';

const ResCard = (props) => {
  const{prodData} = props;
  const{title, brand, price, stock, rating,thumbnail} = prodData;

  return (
    <div className='pro-conatiner'>
        <div className='pro-card'>
            <img className='pro-logo' src={thumbnail} alt ="logo" />
            <h3>{title} </h3> 
            <h3> {brand}</h3>
            <h3>{price} Mrp</h3>
            <h4>stock in:{stock}</h4>
            <h4>{rating} star</h4>
            
        </div>
     </div>

    
  )
}
// export const Category = (ResCard) => {
//   return (props) => {
//     return (
//       <div>
//         <label>beauty</label>
//         <ResCard {...props} />
//       </div>
//     );
//   };
// }

export default ResCard;