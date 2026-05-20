import React, { useState } from 'react';
import productImage from './assets/download.jpg';

function App() {
  const product = {
    name: 'Minimalist Desk Lamp',
    brand: 'Lumina',
    price: '89.00',
    description: 'A simple, elegant desk lamp with warm LED lighting.',
  };

  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isOrderPlaced, setIsOrderPlaced] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    address: '',
  });

  const handleOpenCheckout = () => {
    setIsOrderPlaced(false);
    setIsCheckoutOpen(true);
  };

  const handleCloseCheckout = () => {
    setIsCheckoutOpen(false);
    setIsOrderPlaced(false);
  };

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((currentFormData) => ({
      ...currentFormData,
      [name]: value,
    }));
  };

  const handleCheckout = (event) => {
    event.preventDefault();
    setIsOrderPlaced(true);
  };

  return (
    <div className="container">
      <header className="header">
        <h1>BasicStore</h1>
        <p>Simple products. Elegant design.</p>
      </header>

      <main className="grid single-card-layout">
        <div className="card featured-card">
          <img className="product-image" src={productImage} alt="Minimalist desk lamp" />
          <h2 className="card-title">{product.name}</h2>
          <p className="card-brand">{product.brand}</p>
          <p className="card-description">{product.description}</p>
          <div className="card-footer">
            <span className="card-price">₹{product.price}</span>
            <button className="btn-simple" onClick={handleOpenCheckout}>
              Buy Now
            </button>
          </div>
        </div>
      </main>

      {isCheckoutOpen && (
        <div className="modal-overlay" onClick={handleCloseCheckout}>
          <div
            className="modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="checkout-title"
            onClick={(event) => event.stopPropagation()}
          >
            {isOrderPlaced ? (
              <div className="success-state">
                <h2 id="checkout-title">Order placed</h2>
                <img className="success-image" src={productImage} alt="Minimalist desk lamp" />
                <p>Your order has been placed successfully.</p>
                <button className="btn-simple" onClick={handleCloseCheckout}>
                  Close
                </button>
              </div>
            ) : (
              <form className="checkout-form" onSubmit={handleCheckout}>
                <h2 id="checkout-title">Checkout details</h2>
                <p className="checkout-subtitle">
                  Enter your details to complete the purchase.
                </p>

                <label className="field">
                  Full name
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="John Doe"
                    required
                  />
                </label>

                <label className="field">
                  Email address
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="john@example.com"
                    required
                  />
                </label>

                <label className="field">
                  Address
                  <textarea
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    placeholder="Enter your delivery address"
                    rows="4"
                    required
                  />
                </label>

                <div className="modal-actions">
                  <button type="button" className="btn-secondary" onClick={handleCloseCheckout}>
                    Cancel
                  </button>
                  <button type="submit" className="btn-simple">
                    Check out
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
