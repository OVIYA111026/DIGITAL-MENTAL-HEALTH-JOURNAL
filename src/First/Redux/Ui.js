import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { addToCart, removeFromCart } from './CartAction'

const Ui = () => {
  const dispatch = useDispatch();
  const cartdata = useSelector((state) => state.item);

  const products = [
    { id: 1, productname: "Car", price: 100000, image: "/image/car.jfif" },
    { id: 2, productname: "Mobile", price: 2000000, image: "/image/phone.jfif" },
    { id: 3, productname: "Bike", price: 2000000, image: "/image/bike.jfif" }
  ];

  console.log(cartdata);

  return (
    <>
      <div style={{ display: "flex", gap: "20px", justifyContent: "center" }}>
        {products.map((value, index) => (
          <div
            key={index}
            style={{
              width: "200px",
              height: "200px",
              borderRadius: "20px",
              backgroundImage: `url(${value.image})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              color: "white",
              fontWeight: "bold",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              boxShadow: "0 2px 8px rgba(0,0,0,0.2)"
            }}
          >
            <h3>{value.productname}</h3>
            <button onClick={() => dispatch(addToCart(value))}>
              Add to Cart
            </button>
          </div>
        ))}
      </div>

      <hr />
      <div style={{ textAlign: "center" }}>
        {cartdata.map((value, index) => (
          <li key={index}>
            {value.productname}
            <button onClick={() => dispatch(removeFromCart(value.id))}>
              Remove
            </button>
          </li>
        ))}
      </div>
    </>
  );
};

export default Ui;
