import { useEffect, useState, useContext } from "react";
import "../styles/MenuArray.css";
import { CartContext } from "../context/CartContext.jsx";

function Coldbev() {
  const [items, setItems] = useState([]);
  const { addItem } = useContext(CartContext);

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
  
  const categories = ["Cold Coffee"];

  const handleAddToCart = (item) => {
    console.log("Item passed to handleAddToCart:", item);
    addItem({
      itemId: item.itemId,
      title: item.itemName,
      price: item.price,
      size: "Regular"
    });
  };

  return (
    <>
      {categories.map((category) => (
        <div key={category}>
          <h2 className="menuHeading">{category}</h2>
          <div className="menuNav">
          </div>
          <div className="menu-container">
            {filterByGroup(category).map((item) => (
              <div key={item.itemId} className="menu-card">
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

export default Coldbev;