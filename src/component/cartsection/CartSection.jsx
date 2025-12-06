import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router";
import { clearItem, removeitem } from "../../Redux/slice";
import { useEffect, useState } from "react";

const CartSection = () => {
  const addedProducts = useSelector((state) => state.cart.items);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [cartitmes, setcartitems] = useState(addedProducts);

  useEffect(() => {
    setcartitems(addedProducts);
  }, [addedProducts]);
  const manageQuantity = (id, qty) => {
    let quantity = parseInt(qty) > 1 ? parseInt(qty) : 1;

    const updatedCart = cartitmes.map((item) =>
      item.id === id ? { ...item, quantity: quantity } : item
    );

    setcartitems(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
  };

  return (
    <div className="cartContainer">
      <button className="cartCloseBtn" onClick={() => navigate("/")}>
        ×
      </button>

      <h2 className="cartHeading">Your Cart</h2>

      {/* <!-- SCROLLABLE CART ITEMS --> */}
      {cartitmes.length > 0 ? (
        <div className="cartItemsScrollable">
          {Array.isArray(cartitmes) &&
            cartitmes.map((item) => {
              return (
                <div key={item.id} className="cartItemBox">
                  <img src={item.thumbnail} className="cartImg" />

                  <div className="cart-middle">
                    <h4 className="cartNameTag">{item.title}</h4>
                    <p className="cartPriceTag">
                      $
                      {(item.quantity
                        ? item.price * item.quantity
                        : item.price
                      ).toFixed(2)}
                    </p>
                  </div>

                  <div className="cartQtyBox">
                    <button
                      className="cartQtyBtn"
                      o
                      onClick={() => {
                        let currentQty = parseInt(item.quantity) || 1;

                        if (currentQty === 1) {
                          dispatch(removeitem(item));
                        } else {
                          manageQuantity(item.id, currentQty - 1);
                        }
                      }}
                    >
                      -
                    </button>
                    <input
                      type="number"
                      className="cartQtyInput"
                      value={item.quantity ?? 1}
                      onChange={(e) => manageQuantity(item.id, e.target.value)}
                    />
                    <button
                      className="cartQtyBtn"
                      onClick={() => {
                        let qty = (parseInt(item.quantity) || 1) + 1;
                        manageQuantity(item.id, qty);
                      }}
                    >
                      +
                    </button>
                  </div>
                </div>
              );
            })}
        </div>
      ) : (
        <div className="cartEmptyBox" id="cartEmptyBox">
          <h3 className="emptyMsg">Your cart is empty</h3>
          <Link className="browseBtn" to="/">
            Browse Products
          </Link>
        </div>
      )}

      {/* <!-- FIXED BOTTOM SECTION --> */}
      {cartitmes.length > 0 ? (
        <div className="cartBottomArea">
          <div className="cartTotalBox">
            <span className="totalText">Total:</span>
            <span className="totalAmount" id="totalAmount">
              $
              {cartitmes
                .reduce(
                  (Sum, item) =>
                    item.quantity
                      ? Sum + item.price * parseInt(item.quantity)
                      : Sum + item.price,
                  0
                )
                .toFixed(2)}
            </span>
          </div>
          <button className="checkoutBtn" onClick={()=>{
              localStorage.clear();
              dispatch(clearItem())
            alert("congratulation your order is conirm please few days to Delever the item")
            navigate("/")
          
          }}>Checkout</button>

          <p className="cartTerms">
            By proceeding you agree to our
            <a href="#" className="termLink">
              Terms & Conditions
            </a>
          </p>
        </div>
      ) : (
        ""
      )}
    </div>
  );
};

export default CartSection;
