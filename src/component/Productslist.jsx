import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { additem, removeitem } from "../Redux/slice";

export default function Productslist() {
  const { id } = useParams(); 
  const dispatch=useDispatch()
  const [product, setProduct] = useState(null);
    const data= useSelector((state) => state.products.items ?? []);
      const cartSelector = useSelector((state) => state.cart.items ?? []);
    


  useEffect(() => {
        const found = data.find((item) => item.id == id);
        setProduct(found);
      ;
  }, [id,data]);

 if (!product)
    return (
      <div className="text-center text-xl py-20">Loading product...</div>
    );
return (
   <div className="product-detail-container">

  {/* LEFT SIDE BIG IMAGE */}
  <div className="product-left">

    {/* Small images */}
    <div className="thumb-row">
        <img src={product.thumbnail}  className="thumb-img" />
    </div>
  </div>

  {/* RIGHT SIDE DETAILS */}
  <div className="product-right">
    <h1 className="title">{product.title}</h1>

    <p className="price">
      ${product.price}  
      <span className="discount">{product.discountPercentage}% OFF</span>
    </p>

    <p className="rating">⭐ {product.rating} / 5</p>

    <p className="status">
      {product.availabilityStatus === "In Stock" ? "🟢 In Stock" : "🔴 Out of Stock"}
    </p>

    <p className="desc">{product.description}</p>

    <div className="btn-row">
      {cartSelector.find((caritem) => caritem?.id === product.id) ? (
                     <button
                       onClick={() => dispatch(removeitem(product))}
                       className="already-added "
                     >
                       Remove To Cart
                     </button>
                   ) : (
                     <button
                       className="add-cart-btn"
                       onClick={() => dispatch(additem(product))}
                     >
                       Add to Cart
                     </button>
                   )}
    </div>

    {/* SPECS TABLE */}
    <h2 className="spec-title">Specifications</h2>
    <table className="spec-table">
      <tbody>
        <tr><td>Brand</td><td>{product.brand}</td></tr>
        <tr><td>Category</td><td>{product.category}</td></tr>
        <tr><td>SKU</td><td>{product.sku}</td></tr>
        <tr><td>Weight</td><td>{product.weight} g</td></tr>
        <tr><td>Minimum Order</td><td>{product.minimumOrderQuantity}</td></tr>
        <tr><td>Shipping</td><td>{product.shippingInformation}</td></tr>
        <tr><td>Return Policy</td><td>{product.returnPolicy}</td></tr>
        <tr><td>Warranty</td><td>{product.warrantyInformation}</td></tr>
        <tr>
          <td>Dimensions</td>
          <td>{product.dimensions.width} x {product.dimensions.height} x {product.dimensions.depth}</td>
        </tr>
      </tbody>
    </table>

  </div>
</div>
  );
}
