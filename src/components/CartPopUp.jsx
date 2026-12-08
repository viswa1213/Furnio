import sofa1 from "../assets/sofa1.png";
import closeCart from "../assets/closeCart.png";
import { useDispatch } from "react-redux";
import { deleteAtCart } from "../features/cartSlice";
function CartPopUp({ onClickCloseCart }) {

  const cartItems = useSelector((state) => state.cart.cartItems);
  const dispatch = useDispatch();
  return (
    <>
      <section onClick={(e) => e.stopPropagation()}>
        <div className="fixed top-0 right-0 w-[417px] h-[746px] bg-[#FFFFFF] flex flex-col justify-between rounded-b-2xl">
          <div className="flex flex-col gap-10 p-10">
            <div className="flex flex-row justify-between">
              <div>Shopping Cart</div>
              <button className="hover:cursor-pointer">
                <img
                  className="h-[25px] w-[25x]"
                  src={closeCart}
                  alt=""
                  onClick={onClickCloseCart}
                />
              </button>
            </div>

            <div className="h-[2px] bg-black w-[300px]"></div>

            <div className="flex flex-col justify-between items-center gap-10">
              {cartItems.map((item) => {
                return (
                  <div
                    key={item.productId}
                    className="flex flex-row justify-between items-center gap-10"
                  >
                    <img
                      className="h-[80px] w-[80px] rounded-2xl"
                      src={item.productImg}
                      alt=""
                    />
                    <div className="flex flex-col gap-2">
                      <div>{item.productName}</div>
                      <div className="flex flex-row gap-4">
                        <div>{item.productQuantity}</div>
                        <div>X</div>
                        <div>Rs. {item.productAmount}</div>
                      </div>
                    </div>
                    <div onClick={() => dispatch(deleteAtCart(item.productId))} className="h-[25px] w-[25px] flex justify-center items-center bg-gray-600 text-white rounded-full cursor-pointer">
                      X
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div>
            <div className="flex flex-row justify-between items-cente pl-10 pr-10 pb-5">
              <div>Subtotal</div>
              <div>Rs. 520,000.00</div>
            </div>
            <div className="h-[2px] w-full bg-gray-500"></div>

            <div className="flex justify-center items-center gap-5 p-10">
              <button className="border-1 border-black rounded-4xl h-[30px] w-[87px]">
                Cart
              </button>
              <button className="border-1 border-black rounded-4xl h-[30px] w-[118px]">
                Checkout
              </button>
              <button className="border-1 border-black rounded-4xl h-[30px] w-[135px]">
                Comparison
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default CartPopUp;
