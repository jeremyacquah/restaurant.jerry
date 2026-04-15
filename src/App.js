import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  MapPin,
  Phone,
  Clock,
  Star,
  ChevronRight,
  MenuSquare,
  ArrowRight
} from "lucide-react";
import "./App.css";

const menuItems = [
  { id: 1, name: "Grilled Tilapia", category: "Popular", price: "GH₵ 80", desc: "Signature fresh tilapia perfectly grilled, served with spicy salsa and natural herbs.", img: "/Tilapia.jpg?v=1" },
  { id: 2, name: "Ivorian Attiéké", category: "Popular", price: "GH₵ 25", desc: "Authentic steamed cassava couscous, served fresh with a side of vegetables.", img: "https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?auto=format&fit=crop&w=800&q=80" },
  { id: 3, name: "Chicken Kedjenou", category: "Mains", price: "GH₵ 95", desc: "Tender chicken and vegetables slow-cooked in a sealed clay pot for maximum flavor.", img: "/unnamed-2.jpg?v=1" },
  { id: 4, name: "Cassava Fish", category: "Mains", price: "GH₵ 70", desc: "Crispy fried cassava fish perfectly seasoned with traditional African spices.", img: "/cass.jpg?v=1" },
  { id: 5, name: "Bissap Drink", category: "Drinks", price: "GH₵ 15", desc: "Chilled home-brewed African hibiscus juice with a hint of mint.", img: "https://images.unsplash.com/photo-1556881286-fc6915169721?auto=format&fit=crop&w=800&q=80" },
  { id: 6, name: "Ginger Juice", category: "Drinks", price: "GH₵ 15", desc: "Refreshing and spicy authentic ginger drink.", img: "https://images.unsplash.com/photo-1613478223719-2ab802602423?auto=format&fit=crop&w=800&q=80" },
  { id: 7, name: "Fried Yam", category: "Sides", price: "GH₵ 20", desc: "Golden fried yam strips, crisp on the outside and soft inside.", img: "/Yam.jpg?v=1" },
  { id: 8, name: "Lightly Fried Vegetables", category: "Sides", price: "GH₵ 25", desc: "A seasonal mix of local vegetables sautéed with love.", img: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=80" },
];

const reviews = [
  { id: 1, author: "Aba Etsiah", rating: 4, date: "3 months ago", text: "Food arrived in good time (15 mins) and presentation was good. Place has rustic decor and the section near the front doesn't have aircon. Pricing is on the more affordable side for Osu.", type: "Local Guide" },
  { id: 2, author: "Craig BTC", rating: 2, date: "4 months ago", text: "I waited nearly an hour for a shrimp salad!! Then when it finally arrived there was no shrimp… they said they ran out.", type: "Local Guide" },
  { id: 3, author: "Marissa H.", rating: 1, date: "2 months ago", text: "We came here for fried fish and we were told it would be 30 minutes to get our food. We waited over an hour...", type: "Reviewer" },
];

const App = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleOrder = () => {
    window.open("https://wa.me/233242984828", "_blank");
  };

  const fadeInUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  return (
    <div className="app-container">
      {/* Navigation */}
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="logo">CHEZ CLARISSE</div>
        <div className="nav-links">
          <a href="#about" className="nav-link">About</a>
          <a href="#menu" className="nav-link">Menu</a>
          <a href="#reviews" className="nav-link">Reviews</a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero">
        <img
          src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1600&q=80"
          alt="Restaurant Interior"
          className="hero-bg"
        />
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <motion.div initial="hidden" animate="visible" variants={fadeInUp}>
            <span className="hero-subtitle">Mama Africa</span>
            <h1 className="hero-title">
              Authentic African<br />
              <span className="gradient-text">Soul Food</span> in Osu
            </h1>

            <div className="rating-badge">
              <Star size={20} fill="#f59e0b" color="#f59e0b" />
              <span style={{ fontWeight: 600, color: 'white' }}>4.1</span>
              <span style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>(1,213 Reviews)</span>
            </div>

            <div className="hero-buttons">
              <button className="btn btn-primary" onClick={handleOrder}>
                Order Now <ChevronRight size={20} />
              </button>
              <a href="#menu" className="btn btn-outline" style={{ textDecoration: 'none' }}>
                View Menu
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Info Section (Overlapping Hero) */}
      <section id="about" className="info-section">
        <div className="info-grid auto-container">
          <motion.div
            className="info-card glass-panel"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <div className="info-icon">
              <MapPin size={30} />
            </div>
            <div className="info-text">
              <h3>Find Us</h3>
              <p>8th Ln, Osu, Accra<br />HR78+MC Accra</p>
            </div>
          </motion.div>

          <motion.div
            className="info-card glass-panel"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <div className="info-icon">
              <Clock size={30} />
            </div>
            <div className="info-text">
              <h3>Opening Hours</h3>
              <p>Opens 9:30 am Daily<br />Dine-in • Takeaway • Delivery</p>
            </div>
          </motion.div>

          <motion.div
            className="info-card glass-panel"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <div className="info-icon">
              <Phone size={30} />
            </div>
            <div className="info-text">
              <h3>Reservations & Delivery</h3>
              <p>024 298 4828<br />Call us or order online</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Menu Section */}
      <section id="menu" className="section">
        <div className="section-header">
          <h2 className="section-subtitle">Discover Menu</h2>
          <h1 className="section-title">Popular Highlights</h1>
        </div>

        <motion.div
          className="menu-grid"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {menuItems.map((item) => (
            <motion.div key={item.id} className="menu-item" variants={fadeInUp}>
              <div className="menu-img-container">
                <span className="menu-category">{item.category}</span>
                <img src={item.img} alt={item.name} className="menu-img" />
              </div>
              <div className="menu-content">
                <div className="menu-header">
                  <h3>{item.name}</h3>
                  <span className="menu-price">{item.price}</span>
                </div>
                <p className="menu-desc">{item.desc}</p>
                <button
                  className="btn btn-outline"
                  style={{ width: '100%', padding: '12px', justifyContent: 'center' }}
                  onClick={() => handleOrder(item.name)}
                >
                  <MenuSquare size={18} style={{ marginRight: '8px' }} /> Add to Order
                </button>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Reviews Section */}
      <section id="reviews" className="section reviews-section glass-panel" style={{ borderRadius: 0, borderLeft: 'none', borderRight: 'none' }}>
        <div className="section-header">
          <h2 className="section-subtitle">Customer Voices</h2>
          <h1 className="section-title">What They Say</h1>
        </div>

        <motion.div
          className="reviews-grid"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {reviews.map((review) => (
            <motion.div key={review.id} className="review-card glass-panel" variants={fadeInUp}>
              <div className="review-header">
                <div className="review-avatar">
                  {review.author.charAt(0)}
                </div>
                <div className="review-author">
                  <h4>{review.author}</h4>
                  <span className="review-meta">{review.type} • {review.date}</span>
                </div>
              </div>
              <div className="review-stars">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} fill={i < review.rating ? "#fbbf24" : "transparent"} color={i < review.rating ? "#fbbf24" : "#4b5563"} />
                ))}
              </div>
              <p className="review-text">"{review.text}"</p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-col">
            <h3>Chez Clarisse</h3>
            <p style={{ color: 'var(--text-muted)', lineHeight: '1.6', marginBottom: '20px' }}>
              Experience the authentic taste of Mama Africa in the heart of Osu, Accra.
              Serving the best local and continental Ivorian dishes.
            </p>
            <div style={{ display: 'flex', gap: '15px' }}>
              <span className="info-icon" style={{ width: '40px', height: '40px', fontWeight: 'bold' }}>FB</span>
              <span className="info-icon" style={{ width: '40px', height: '40px', fontWeight: 'bold' }}>IG</span>
              <span className="info-icon" style={{ width: '40px', height: '40px', fontWeight: 'bold' }}>X</span>
            </div>
          </div>

          <div className="footer-col">
            <h3>Quick Links</h3>
            <ul className="footer-links">
              <li><a href="#about">About Us</a></li>
              <li><a href="#menu">Our Menu</a></li>
              <li><a href="#reviews">Customer Reviews</a></li>
              <li><a href="#">Directions</a></li>
              <li><a href="#">Contact</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <h3>Visit Us</h3>
            <ul className="footer-links">
              <li style={{ display: 'flex', gap: '10px', color: 'var(--text-muted)' }}>
                <MapPin size={20} color="var(--primary)" style={{ flexShrink: 0 }} />
                8th Ln, Osu, Accra (Behind Ecobank)
              </li>
              <li style={{ display: 'flex', gap: '10px', color: 'var(--text-muted)' }}>
                <Phone size={20} color="var(--primary)" style={{ flexShrink: 0 }} />
                024 298 4828
              </li>
              <li style={{ display: 'flex', gap: '10px', color: 'var(--text-muted)' }}>
                <Clock size={20} color="var(--primary)" style={{ flexShrink: 0 }} />
                Open Daily from 9:30 am
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Chez Clarisse Mama Africa. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;
