import { useEffect, useState, useContext } from "react";
import "../styles/Menu.css";
import { CartContext } from "../context/CartContext.jsx";

function Cakes() {
  const [items, setItems] = useState([]);
  const { addItem } = useContext(CartContext);

  useEffect(() => {
    fetch("https://localhost:7264/api/MenuItems")
      .then((res) => res.json())
      .then((data) => {
        console.log("Fetched data:", data); // ✅ Add this line to inspect itemId or id
        setItems(data);
      })
      .catch((err) => console.error("Error fetching menu:", err));
  }, []);

  useEffect(() => {
    fetch("https://localhost:7264/api/MenuItems")
      .then((res) => res.json())
      .then((data) => {
        console.log("Fetched data:", data);
        setItems(data);
      })
      .catch((err) => console.error("Error fetching menu:", err));
  }, []);

  const filterByGroup = (category) =>
    items.filter((item) => item.category === category);

  const categories = ["Cakes"];

  const handleAddToCart = (item) => {
    addItem({
      itemId: item.itemId,
      title: item.itemName,
      price: item.price,
      size: "Slice" 
    });
  };

  return (
    <>
      {categories.map((category) => (
        <div key={category}>
          <h2 className="menuHeading">{category}</h2>
          <div className="menu-container">
            {filterByGroup(category).map((item) => (
              <div key={item.itemName} className="menu-card">
                <img src={item.imageUrl || "placeholder.jpg"} alt={item.itemName} />
                <h3>{item.itemName}</h3>
                <p>{item.description}</p>
                <div className="price">
                  <p>{item.price ? `R${item.price.toFixed(2)}` : "Price not available"}</p>
                </div>
                <button className="add-btn" onClick={() => handleAddToCart(item)}>
                  Add to Cart
                </button>
              </div>
            ))}
          </div>
        </div>
      ))}
    </>
    
  );
}

export default Cakes;
