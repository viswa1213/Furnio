import logo from '../assets/logo.png';
import favorite from '../assets/favorites.png';
import search from '../assets/search.png';
import loggedOut from '../assets/loggedOut.png';
import loggedIn from "../assets/loggedin.png"
import cart from '../assets/cart.png';
import {Link, useNavigate} from "react-router-dom";
import { use, useState } from 'react';
import { useSelector } from 'react-redux';
import userLoggedInIMG from "../assets/userLoggedIn.png";
import userLoggedOutIMG from "../assets/userLoggedOut.png";
import signInSymbolIMG from "../assets/signInSymbol.png";
import unknown from "../assets/unknown.png";
function Navbar(){

    const cartItems = useSelector((state) => state.cart.cartItems);
    const wishListItems = useSelector((state) => state.wishList.wishListItems)
    const isLoggedin = useSelector((state) => state.auth.isAuthenticated);
    const [isUserClicked , setIsUserClicked] = useState(false);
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
                <button className='hover:cursor-pointer' onClick={() => setIsUserClicked(!isUserClicked)}><img src={isLoggedin ? loggedIn : loggedOut} alt=""  className='h-[30px] w-[30px]'/></button>
                <button className='relative hover:cursor-pointer' onClick={() => navigate('/wishList')}>
                    <div className='absolute h-[14px] w-[14px] bg-red-600 -top-1 -right-1 rounded-4xl text-white text-[10px] flex justify-center items-center'>{wishListItems.length}</div>
                    <img src={favorite} alt="" />
                    </button>
                <button className='hover:cursor-pointer relative'>
                    <div className='absolute h-[14px] w-[14px] bg-red-600 -top-1 -right-1 rounded-4xl text-white text-[10px] flex justify-center items-center'>{cartItems.length}</div>
                    <img onClick={() => navigate(`/cart`)} src={cart} alt="" />
                </button>
            </div>
        </div>



        {isUserClicked && (
            <div className='absolute z-50 right-5 top-28'>
                <div className='h-[150px] w-[300px] bg-white relative rounded-2xl'>
                    {isLoggedin ? (
                        <div className='p-5 flex flex-col justify-center items-start gap-4'>
                            <div className='flex flex-row justify-around items-start gap-[10px]'>
                                <img src={userLoggedInIMG} alt="" className='h-[50px] w-[50px]' />
                                <div className='flex flex-col justify-center items-start'>
                                    <div>Viswanath</div>
                                    <div>viswa2997@gmail.com</div>
                                </div>
                            </div>
                            <div className='flex flex-row justify-between items-center gap-5'>
                                <button className='h-[50px] w-[100px] bg-red-600 rounded-2xl flex flex-row justify-center items-center gap-[5px] text-white hover:cursor-pointer'><span>Log out</span> <img src={signInSymbolIMG} alt="" className='h-[20px] w-[20px]' /></button>
                                <button className='h-[50px] w-[100px] bg-[#41BBD6] rounded-2xl text-white cursor-pointer'>Profile</button>
                            </div>
                        </div>
                     ) : (
                        <div className='p-5 flex flex-col justify-center items-start gap-4'>
                            <div className='flex flex-row justify-around items-start gap-[10px]'>
                                <img src={unknown} alt="" className='h-[40px] w-[40px]' />
                                <div className='flex flex-col justify-center items-start'>
                                    <div></div>
                                    <div></div>
                                </div>
                            </div>
                            <div className='flex flex-row justify-between items-center gap-5'>
                                <button className='h-[50px] w-[100px] bg-green-600 rounded-2xl flex flex-row justify-center items-center gap-[10px] text-white hover:cursor-pointer'><span>Sign In</span> <img src={signInSymbolIMG} alt="" className='h-[20px] w-[20px]' /></button>
                            </div>
                        </div>
                     )}
                </div>
            </div>
            
        )}
        </>
    )
}
export default Navbar;