import logo from '../assets/logo.png';
import favorite from '../assets/favorites.png';
import search from '../assets/search.png';
import user from '../assets/user.png';
import cart from '../assets/cart.png';
import {Link, useNavigate} from "react-router-dom";
import { use } from 'react';
function Navbar(){

    const navigate = useNavigate();
    return(
        <>
        <div className="h-[100px] w-[1440px] bg-amber-grey flex flex-row items-center justify-around">
            <Link to={'/'}>
            <div className="flex flex-row items-center hover:cursor-pointer">
                <img className='w-[50px] h-[32px]' src={logo} alt="" />
                <div className="text-[34px] font-bold font-montserrat">Furnio</div>
            </div></Link>

            <div className='flex flex-row gap-[75px] list-none'>
                <li className='hover:underline'><Link to="/">Home</Link></li>
                <li className='hover:underline'><Link to="/shop">Shop</Link></li>
                <li className='hover:underline'><Link>About</Link></li>
                <li className='hover:underline'><Link to="/contact">Contact</Link></li>
            </div>

            <div className='flex flex-row items-center gap-[50px]'>
                <img src={user} alt="" />
                <img src={search} alt="" />
                <img src={favorite} alt="" />
                <button className='hover:cursor-pointer'><img onClick={() => navigate(`/cart`)} src={cart} alt="" /></button>
            </div>
        </div>
        </>
    )
}
export default Navbar;