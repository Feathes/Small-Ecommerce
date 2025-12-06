import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { additem, removeitem } from "../Redux/slice";
import { fetchProducts } from "../Redux/Productslice";
import { Link } from "react-router-dom";

const Product = () => {
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  // ...existing code...
  const selector = useSelector((state) => state.products.items ?? []);
  const cartSelector = useSelector((state) => state.cart.items ?? []);
  console.log(selector);
  console.log(cartSelector);
  // ...existing code...

  return (
    <div className="product">
      {Array.isArray(selector) &&
        selector.map((item) => {
          return (
            <div key={item.id} className="product-card">
              <Link
                to={`/product/${item.id}`}
              >
                <img
                  src={item.thumbnail}
                  alt="Product"
                  className="product-img"
                />
              </Link>

              <h3 className="product-name">{item.title}</h3>

              <p className="product-price"> Price:${item.price}</p>

              {cartSelector.find((caritem) => caritem?.id === item.id) ? (
                <button
                  onClick={() => dispatch(removeitem(item))}
                  className="already-added "
                >
                  Remove To Cart
                </button>
              ) : (
                <button
                  className="add-cart-btn"
                  onClick={() => dispatch(additem(item))}
                >
                  Add to Cart
                </button>
              )}
            </div>
          );
        })}
    </div>
  );
};
// ...existing code...

export default Product;
