import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export default function GiftPage() {
  const [selectedGift, setSelectedGift] = useState(null);

  const giftCategories = [
    {
      id: 'subscriptions',
      title: 'Premium Subscriptions',
      icon: 'bi-gem',
      color: 'text-warning',
      gifts: [
        {
          id: 'premium-monthly',
          name: 'Premium Monthly',
          price: '$9.99',
          description: 'Full access to all content for one month',
          features: ['Unlimited streaming', 'HD & 4K quality', 'No ads', 'Download offline'],
          popular: true
        },
        {
          id: 'premium-yearly',
          name: 'Premium Yearly',
          price: '$99.99',
          description: 'Best value - save 17% with annual subscription',
          features: ['Everything in Premium', '2 months free', 'Priority support', 'Early access'],
          popular: false
        }
      ]
    },
    {
      id: 'merchandise',
      title: 'Exclusive Merchandise',
      icon: 'bi-bag-heart-fill',
      color: 'text-danger',
      gifts: [
        {
          id: 'hoodie',
          name: 'ReelEscape Hoodie',
          price: '$49.99',
          description: 'Comfortable premium hoodie with our logo',
          features: ['100% cotton', 'Multiple sizes', 'Limited edition', 'Free shipping'],
          popular: true
        },
        {
          id: 'mug',
          name: 'Movie Night Mug',
          price: '$19.99',
          description: 'Perfect for your coffee during movie marathons',
          features: ['Ceramic material', 'Dishwasher safe', '12oz capacity', 'Gift box included'],
          popular: false
        }
      ]
    },
    {
      id: 'experiences',
      title: 'Unique Experiences',
      icon: 'bi-star-fill',
      color: 'text-info',
      gifts: [
        {
          id: 'meet-greet',
          name: 'Virtual Meet & Greet',
          price: '$199.99',
          description: 'Exclusive video call with your favorite actor',
          features: ['30-minute session', 'Personalized autograph', 'Photo opportunity', 'Certificate'],
          popular: false
        },
        {
          id: 'premiere-access',
          name: 'Early Premiere Access',
          price: '$29.99',
          description: 'Watch new releases 48 hours before everyone else',
          features: ['Early access', 'Exclusive content', 'Director commentary', 'Behind scenes'],
          popular: true
        }
      ]
    }
  ];

  const handleGiftSelect = (gift) => {
    setSelectedGift(gift);
  };

  const handlePurchase = (giftId) => {
    alert(`Thank you! You've selected ${giftId}. This is a demo - no actual purchase was made.`);
    setSelectedGift(null);
  };

  const handleGiftCardClick = (amount) => {
    alert(`Gift card of $${amount} selected! This is a demo - no actual purchase was made.`);
  };

  const handleSendGiftCard = () => {
    alert('Gift card sending feature would open here! This is a demo.');
  };

  const handleSpecialOfferClick = (offer) => {
    alert(`${offer} offer selected! This is a demo - no actual purchase was made.`);
  };

  return (
    <div className="gift-page-container">
      {/* Enhanced Hero Section */}
      <div className="gift-hero-section">
        <div className="gift-hero-background">
          <div className="gift-hero-pattern"></div>
          <div className="gift-hero-particles">
            <div className="gift-particle gift-particle-1"></div>
            <div className="gift-particle gift-particle-2"></div>
            <div className="gift-particle gift-particle-3"></div>
            <div className="gift-particle gift-particle-4"></div>
            <div className="gift-particle gift-particle-5"></div>
          </div>
        </div>
        
        <div className="container">
          <div className="gift-hero-content">
            <div className="gift-hero-icon-container">
              <div className="gift-hero-icon-wrapper">
                <div className="gift-hero-icon-circle">
                  <i className="bi bi-gift-fill gift-hero-icon"></i>
                </div>
                <div className="gift-hero-icon-glow"></div>
              </div>
            </div>
            
            <h1 className="gift-hero-title">Gift Center</h1>
            <p className="gift-hero-subtitle">Share the magic of entertainment with your loved ones</p>
            
            <div className="gift-hero-stats">
              <div className="gift-stat">
                <div className="gift-stat-number">1000+</div>
                <div className="gift-stat-label">Happy Recipients</div>
              </div>
              <div className="gift-stat">
                <div className="gift-stat-number">24/7</div>
                <div className="gift-stat-label">Instant Delivery</div>
              </div>
              <div className="gift-stat">
                <div className="gift-stat-number">100%</div>
                <div className="gift-stat-label">Satisfaction</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container py-5">

        {/* Enhanced Gift Categories */}
        <div className="gift-categories-section">
          <div className="gift-categories-header">
            <h2 className="gift-categories-title">Choose Your Perfect Gift</h2>
            <p className="gift-categories-subtitle">Discover amazing gifts for every occasion</p>
          </div>
          
          <div className="row g-4">
            {giftCategories.map((category, index) => (
              <div key={category.id} className="col-12 col-lg-4">
                <div className="gift-category-card" style={{ animationDelay: `${index * 0.2}s` }}>
                  <div className="gift-category-card-inner">
                    <div className="gift-category-header">
                      <div className="gift-category-icon-container">
                        <div className="gift-category-icon-wrapper">
                          <i className={`bi ${category.icon} gift-category-icon`}></i>
                        </div>
                        <div className="gift-category-icon-glow"></div>
                      </div>
                      <h3 className="gift-category-title">{category.title}</h3>
                    </div>
                    
                    <div className="gift-category-content">
                      {category.gifts.map((gift) => (
                        <div
                          key={gift.id}
                          className={`gift-item ${gift.popular ? 'gift-item-popular' : ''}`}
                          onClick={() => handleGiftSelect(gift)}
                        >
                          {gift.popular && (
                            <div className="gift-item-badge">
                              <span>Popular</span>
                            </div>
                          )}
                          <div className="gift-item-content">
                            <div className="gift-item-info">
                              <h4 className="gift-item-name">{gift.name}</h4>
                              <p className="gift-item-description">{gift.description}</p>
                            </div>
                            <div className="gift-item-price">{gift.price}</div>
                          </div>
                          <div className="gift-item-hover-effect"></div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Enhanced Gift Cards Section */}
        <div className="gift-cards-section">
          <div className="gift-cards-header">
            <h2 className="gift-cards-title">
              <i className="bi bi-credit-card gift-cards-title-icon"></i>
              Digital Gift Cards
            </h2>
            <p className="gift-cards-subtitle">
              Perfect for any occasion! Send instantly via email or print at home.
            </p>
          </div>
          
          <div className="gift-cards-container">
            <div className="row g-4">
              <div className="col-12 col-lg-8">
                <div className="gift-cards-grid">
                  {[25, 50, 100, 200].map((amount, index) => (
                    <div 
                      key={amount} 
                      className="gift-card-item"
                      style={{ animationDelay: `${index * 0.1}s` }}
                      onClick={() => handleGiftCardClick(amount)}
                    >
                      <div className="gift-card-inner">
                        <div className="gift-card-amount">${amount}</div>
                        <div className="gift-card-label">Gift Card</div>
                        <div className="gift-card-hover-effect"></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="col-12 col-lg-4">
                <div className="gift-cards-cta">
                  <div className="gift-cards-cta-icon">
                    <i className="bi bi-credit-card-fill"></i>
                  </div>
                  <h3 className="gift-cards-cta-title">Send Gift Card</h3>
                  <p className="gift-cards-cta-description">
                    Choose an amount and send instantly to anyone, anywhere.
                  </p>
                  <button 
                    className="gift-cards-cta-button"
                    onClick={handleSendGiftCard}
                  >
                    <i className="bi bi-gift me-2"></i>
                    Send Now
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Enhanced Special Offers */}
        <div className="special-offers-section">
          <div className="special-offers-header">
            <h2 className="special-offers-title">
              <i className="bi bi-star-fill special-offers-title-icon"></i>
              Special Offers
            </h2>
            <p className="special-offers-subtitle">Limited time offers you can't miss</p>
          </div>
          
          <div className="row g-4">
            <div className="col-12 col-lg-6">
              <div 
                className="special-offer-card special-offer-card-primary"
                onClick={() => handleSpecialOfferClick('First Month Free')}
              >
                <div className="special-offer-card-inner">
                  <div className="special-offer-icon">
                    <i className="bi bi-film"></i>
                  </div>
                  <div className="special-offer-content">
                    <h3 className="special-offer-title">First Month Free</h3>
                    <p className="special-offer-description">
                      New users get their first month of Premium absolutely free!
                    </p>
                    <div className="special-offer-badge">Limited Time</div>
                  </div>
                  <div className="special-offer-hover-effect"></div>
                </div>
              </div>
            </div>
            
            <div className="col-12 col-lg-6">
              <div 
                className="special-offer-card special-offer-card-secondary"
                onClick={() => handleSpecialOfferClick('Family Plan')}
              >
                <div className="special-offer-card-inner">
                  <div className="special-offer-icon">
                    <i className="bi bi-people-fill"></i>
                  </div>
                  <div className="special-offer-content">
                    <h3 className="special-offer-title">Family Plan</h3>
                    <p className="special-offer-description">
                      Share with up to 4 family members for just $15.99/month!
                    </p>
                    <div className="special-offer-badge">Best Value</div>
                  </div>
                  <div className="special-offer-hover-effect"></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Enhanced Gift Modal */}
        {selectedGift && (
          <div className="gift-modal-overlay">
            <div className="gift-modal-container">
              <div className="gift-modal">
                <div className="gift-modal-header">
                  <h3 className="gift-modal-title">{selectedGift.name}</h3>
                  <button
                    className="gift-modal-close"
                    onClick={() => setSelectedGift(null)}
                  >
                    <i className="bi bi-x-lg"></i>
                  </button>
                </div>
                
                <div className="gift-modal-body">
                  <div className="row g-4">
                    <div className="col-12 col-md-6">
                      <div className="gift-modal-icon-container">
                        <div className="gift-modal-icon-wrapper">
                          <i className="bi bi-gift-fill gift-modal-icon"></i>
                        </div>
                      </div>
                      <div className="gift-modal-price-container">
                        <div className="gift-modal-price">{selectedGift.price}</div>
                        <p className="gift-modal-description">{selectedGift.description}</p>
                      </div>
                    </div>
                    
                    <div className="col-12 col-md-6">
                      <h5 className="gift-modal-features-title">What's Included:</h5>
                      <ul className="gift-modal-features">
                        {selectedGift.features.map((feature, index) => (
                          <li key={index} className="gift-modal-feature">
                            <i className="bi bi-check-circle-fill gift-modal-feature-icon"></i>
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
                
                <div className="gift-modal-footer">
                  <button
                    className="gift-modal-cancel-btn"
                    onClick={() => setSelectedGift(null)}
                  >
                    Cancel
                  </button>
                  <button
                    className="gift-modal-purchase-btn"
                    onClick={() => handlePurchase(selectedGift.id)}
                  >
                    <i className="bi bi-cart-plus me-2"></i>
                    Purchase Gift
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Enhanced Footer */}
        <div className="gift-page-footer">
          <div className="gift-page-footer-content">
            <h3 className="gift-page-footer-title">Ready to Spread Joy?</h3>
            <p className="gift-page-footer-description">
              Choose the perfect gift and make someone's day special
            </p>
            <Link to="/" className="gift-page-footer-btn">
              <i className="bi bi-house me-2"></i>
              Back to Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
