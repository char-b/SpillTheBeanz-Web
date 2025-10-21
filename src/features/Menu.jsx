import { useState } from "react";
import Hotbev from "../features/Hotbev";
import Coldbev from "../features/Coldbev";
import Ourteas from "../features/Ourteas";
import Muffins from "../features/Muffins";
import Cookies from "../features/Cookies";
import Cakes from "../features/Cakes";

function Menu() {
  const [activeCategory, setActiveCategory] = useState("hotbev");

  const renderCategory = () => {
    switch (activeCategory) {
      case "hotbev":
        return <Hotbev />;
      case "coldbev":
        return <Coldbev />;
      case "ourteas":
        return <Ourteas />;
      case "muffins":
        return <Muffins />;
      case "cookies":
        return <Cookies />;
      case "cakes":
        return <Cakes />;
      default:
        return <Hotbev />;
    }
  };

  return (
    <div>
      <h1 className="text-center text-2xl font-bold mb-4">Our Menu</h1>
      <div className="menu-nav">
        <button className="menu-buttons" onClick={() => setActiveCategory("hotbev")}>Hot Beverages</button>
        <button className="menu-buttons" onClick={() => setActiveCategory("coldbev")}>Cold Beverages</button>
        <button className="menu-buttons" onClick={() => setActiveCategory("ourteas")}>Our Teas</button>
        <button className="menu-buttons" onClick={() => setActiveCategory("muffins")}>Muffins</button>
        <button className="menu-buttons" onClick={() => setActiveCategory("cookies")}>Cookies</button>
        <button className="menu-buttons" onClick={() => setActiveCategory("cakes")}>Cakes</button>
      </div>
      {renderCategory()}
    </div>
  );
}

export default Menu;
