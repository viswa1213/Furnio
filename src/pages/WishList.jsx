import { useDispatch, useSelector } from "react-redux"
import CoverImg from "../components/CoverImg"
import Navbar from "../components/Navbar"
import { Link } from "react-router-dom"
import Delete  from "../assets/delete1.png"
import { removeInWishList } from "../features/wishListSlice"

const wishList = () => {

    const dispatch = useDispatch();
    const wishListItems = useSelector((state) => state.wishList.wishListItems);
    return(
        <>
         <section>
            <Navbar/>
            <CoverImg currentPage={"wishList"}/>

            <div className="flex flex-row gap-5 justify-around items-start p-10">
            <table className="border-separate border-spacing-x-13 border-spacing-y-5">
                <thead className="">
                    <tr className="">
                        <th colSpan={2} className="p-3 text-right">Product</th>
                        <th className="p-3 text-right">Price</th>
                    </tr>
                </thead>
                <tbody className="">
                    {wishListItems.map((item) => {
                    return(
                        <tr key={item.productId}>
                        <td><Link to={`/product/${item.productId}`}><img className="w-[105px] h-[105px]" src={item.productImg}  alt="NOOOO" /></Link></td>
                        <td className="hover:underline hover:cursor-pointer"><Link to={`/product/${item.productId}`}>{item.productName}</Link></td>
                        <td>Rs.{item.productAmount}</td>
                        <td></td>
                        <td></td>
                        <td><button onClick={() => dispatch(removeInWishList(item.productId))} className="cursor-pointer"><img src={Delete} alt="Noooo" /></button></td>
                        </tr>
                    )})}
                </tbody>
            </table>
        </div>
         </section>
        </>
    )
}

export default wishList;