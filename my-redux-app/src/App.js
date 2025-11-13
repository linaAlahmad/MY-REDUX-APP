
import "./App.css";
import { useDispatch, useSelector } from "react-redux";
import { deleteFromCart,addToCart,addToWish,deleteFromWish } from "./reducer";
function App() {
  const cart = useSelector((state) => state.cart);
  const wish = useSelector((state) => state.wish);
  const dispatch = useDispatch();
  const handleAdd = () => {
    const newItem = {
      id: Date.now(),
      name: "product1",
      price : 100,
    };
     dispatch(addToCart(newItem));
  };
const handleDelete = (id) => {
   dispatch(deleteFromCart(id));
}

    const handleAddToWish = () => {
    const newWish = {
      id: Date.now(),
      name: "newWish",
      price: 50,
    }
    dispatch(addToWish(newWish));
   
  };
  
const handleDeleteFromWish = (id) => {
   dispatch(deleteFromWish(id));
};

 return (
    
   <div className="container">
    <div className="product-card">
      <h2 className="product-card h2" >🛒 Cart</h2>
      <button className="product-card button " onClick={handleAdd}>Add Product ➕</button>
      <ul>
        {cart.map((item) => (
          <li key={item.id}>
            {item.name} - {item.price }$
            <button className="product-card button "onClick={()=> handleDelete(item.id)}>Delete Product</button>
          </li>
        ))}
      </ul>
      </div>
  
      <div className="wish-card">
      <h2 className="wish-card h2" >Wish 💖</h2>
        <button  className="wish-card button"onClick={handleAddToWish}>Add Wish</button>
      <ul >
        {wish.map((w) => (
          <li  key={w.id}>
            {w.name} - {w.price}$
            <button className="wish-card button" onClick={()=> handleDeleteFromWish(w.id)}>Delete ♥️</button>
          </li>
        ))}
      </ul>
    </div>
    </div>
   
  
  );
};
export default App;