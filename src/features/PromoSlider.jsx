import React from "react";
import "../styles/promoSlider.css";
import { motion } from "framer-motion";


const promos = [
  {
    id: 1,
    name: "Free Muffin Mondays",
    description: "Get a free muffin with any coffee purchase every Monday!",
    image: "/images/promo1.jpg",
  },
  {
    id: 2,
    name: "Happy Hour",
    description: "Half-price cold brews from 2–4 PM daily.",
    image: "/images/promo2.jpg",
  },
  {
    id: 3,
    name: "Tea Time Treat",
    description: "Buy one tea, get one half off every Friday.",
    image: "/images/promo3.jpg",
  },
  {
    id: 4,
    name: "Cookie Combo",
    description: "Add a cookie to any hot drink for just R8.",
    image: "/images/promo4.jpg",
  },
  {
    id: 6,
    name: "Loyalty Perks",
    description: "Earn double points with every order this month.",
    image: "/images/promo6.jpg",
  },
  {
    id: 7,
    name: "Winter Wonderland",
    description: "30% off all our hot beverages this winter!",
    image: "/images/promo7.jpg",
  },
  {
    id: 8,
    name: "Birthday Treat",
    description: "Free drink on your birthday! Just show your ID.",
    image: "/images/promo8.jpg",
  },
];

export default function PromoSlider() {
  return (
    <motion.div
      className="promo-wrapper"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
    >
      <h2 className="promo-heading">Promotions</h2>
      <div className="promo-slider">
        <div className="promo-track">
          {promos.map((promo) => (
            <div className="promo-card" key={promo.id}>
              <img src={promo.image} alt={promo.name} className="promo-img" />
              <div className="promo-info">
                <h3>{promo.name}</h3>
                <p>{promo.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}