import { Link } from 'react-router-dom';
import './Home.css'; // We'll write custom CSS
import laptopImg from '../assets/images/laptop.jpg';
import smartphoneImg from '../assets/images/smartphone.jpg';

export default function Home() {
  return (
    <section className="home-container">
      {/* Hero Section */}
      <div className="hero">
        <h1>Welcome to <span className="highlight">ShopLite Electronics</span></h1>
        <p>Discover top-quality electronics at the best prices. Shop from a wide range of products today!</p>
        <Link to="/products" className="cta-btn">Start Shopping</Link>
      </div>

      {/* Featured Products */}
      <div className="featured-products">
        <div className="product-card">
          <img 
            src="Laptop.jpg" // Assuming Laptop.jpg is in the public folder or accessible path
            alt="Laptop"
          />
          <h3>Latest Laptops</h3>
          <p>High-performance laptops for work & gaming</p>
        </div>

        <div className="product-card">
          <img 
            src="https://images.unsplash.com/photo-1612832020879-22f7e5f6f3e5"
            alt="Smartphones"
          />
          <h3>Smartphones</h3>
          <p>Latest smartphones at unbeatable prices</p>
        </div>

        <div className="product-card">
          <img 
            src="https://images.unsplash.com/photo-1577985051167-0f7e7e4d20f3"
            alt="Accessories"
          />
          <h3>Accessories</h3>
          <p>Headphones, keyboards, and more</p>
        </div>
      </div>
    </section>
  );
}