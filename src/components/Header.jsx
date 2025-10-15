import React ,{useState} from 'react'
import { Link } from 'react-router-dom';
import "../App.css";
import UseOnlineStatus from '../utils/UseOnlineStatus';
import { useContext } from 'react';
import UserContext from '../utils/UserContext';
import { useSelector } from 'react-redux';
import CartStore from '../utils/CartStore';


const Header = () => {

  const [btnName, setBtnName] = useState("LogIn");
  const onlineStatus = UseOnlineStatus(true);
  const {logginuser}=useContext(UserContext);

  const cartItems=useSelector((store)=>store.cart.items);
  return (
    <div className='header'>
        <div>
          <img className='logo' src= "https://simicart.com/wp-content/uploads/eCommerce-logo.jpg" alt="logo" />
        

        </div>
            
        <div className='nav'>
            <ul>
                <li className='navitems'>Online Status:{
                 
                   onlineStatus ? <span className='online'>🟢</span> : <span className='online'>🔴</span>
                 
                  } </li>

                <li className='navitems'> <Link to="/">🏠 Home</Link> </li>
                <li className='navitems'><Link to="/about">ℹ️ About Us </Link> </li>
                <li className='navitems'><Link to="/contact">📞 Contact Us</Link></li>
                <li className='navitems'><Link to="/cart">🛒Cart({cartItems.length})</Link> </li>
                
                <li className='navitems' ><Link to="/grocery"> Grocery</Link></li>
                <li className='navitems'><Link>user:{logginuser}</Link></li>
                <button className='login' onClick={()=>{
                  btnName === "LogIn"? setBtnName("LogOut"): setBtnName("LogIn");

                }}>{btnName}</button>
            </ul>
        </div>
    </div>
  )
}

export default Header;