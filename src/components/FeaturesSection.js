import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import FeatureModal from './FeatureModal';

export default function FeaturesSection() {
  const [visibleCards, setVisibleCards] = useState([]);
  const [selectedFeature, setSelectedFeature] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const navigate = useNavigate();

  const features = [
    {
      title: "Regardez ReelEscape sur votre TV",
      description: "Regardez ReelEscape sur votre Smart TV, PlayStation, Xbox, Chromecast, Apple TV, lecteur Blu-ray et bien plus.",
      icon: "bi-tv",
      color: "#6ea8fe",
      delay: 0
    },
    {
      title: "Téléchargez vos films pour les regarder hors connexion",
      description: "Enregistrez vos programmes préférés et ayez toujours quelque chose à regarder.",
      icon: "bi-download",
      color: "#4ecdc4",
      delay: 200
    },
    {
      title: "Où que vous soyez",
      description: "Regardez des films et séries en accès illimité sur votre TV, smartphone, tablette et ordinateur.",
      icon: "bi-globe",
      color: "#45b7d1",
      delay: 400
    },
    {
      title: "Créez des profils pour les enfants",
      description: "Les enfants découvrent de nouvelles aventures et retrouvent leurs personnages préférés dans un espace bien à eux.",
      icon: "bi-person-badge",
      color: "#96ceb4",
      delay: 600
    }
  ];

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisibleCards(features.map((_, index) => index));
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  const handleFeatureClick = (feature, index) => {
    setSelectedFeature({ ...feature, index });
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedFeature(null);
  };

  const handleStartNow = () => {
    navigate('/films');
  };

  const handleLearnMore = () => {
    handleFeatureClick(features[0], 0);
  };

  return (
    <section className="features-section py-5 position-relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="features-bg-elements">
        <div className="floating-shape shape-1"></div>
        <div className="floating-shape shape-2"></div>
        <div className="floating-shape shape-3"></div>
        <div className="floating-shape shape-4"></div>
      </div>

      <div className="container position-relative">
        {/* Enhanced Section Header */}
        <div className="text-center mb-5">
          <div className="section-badge mb-3">
            <span className="badge-text">Fonctionnalités</span>
          </div>
          <h2 className="features-title mb-4">
            <span className="title-main">Encore plus de raisons</span>
            <span className="title-accent">de vous abonner</span>
          </h2>
          <div className="title-underline"></div>
          <p className="features-subtitle">
            Découvrez une expérience de streaming exceptionnelle avec des fonctionnalités innovantes
          </p>
        </div>

        {/* Features Grid */}
        <div className="row g-4">
          {features.map((feature, index) => (
            <div 
              key={index} 
              className="col-lg-3 col-md-6"
              style={{
                animationDelay: `${feature.delay}ms`,
                opacity: visibleCards.includes(index) ? 1 : 0,
                transform: visibleCards.includes(index) ? 'translateY(0)' : 'translateY(50px)',
                transition: 'all 0.8s cubic-bezier(0.175, 0.885, 0.32, 1.275)'
              }}
            >
              <div className="feature-card h-100 position-relative">
                {/* Card Background Pattern */}
                <div className="card-pattern"></div>
                
                {/* Card Glow Effect */}
                <div className="card-glow" style={{ '--glow-color': feature.color }}></div>
                
                {/* Card Content */}
                <div className="feature-content">
                  <div className="feature-header">
                    <div 
                      className="feature-icon-wrapper"
                      style={{ '--icon-color': feature.color }}
                    >
                      <i className={`bi ${feature.icon}`}></i>
                    </div>
                    <div className="feature-number">{String(index + 1).padStart(2, '0')}</div>
                  </div>
                  
                  <h3 className="feature-title">{feature.title}</h3>
                  <p className="feature-description">{feature.description}</p>
                  
                  {/* Feature Action Button */}
                  <div className="feature-action">
                    <button 
                      className="btn-feature-more"
                      onClick={() => handleFeatureClick(feature, index)}
                    >
                      <span>En savoir plus</span>
                      <i className="bi bi-arrow-right"></i>
                    </button>
                  </div>
                </div>

                {/* Card Hover Overlay */}
                <div className="card-hover-overlay"></div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA Section */}
        <div className="features-cta text-center mt-5">
          <div className="cta-content">
            <h3 className="cta-title">Prêt à commencer votre aventure ?</h3>
            <p className="cta-description">
              Rejoignez des millions d'utilisateurs qui font confiance à ReelEscape
            </p>
            <div className="cta-buttons">
              <button 
                className="btn btn-primary btn-lg me-3"
                onClick={handleStartNow}
              >
                <i className="bi bi-play-circle me-2"></i>
                Commencer maintenant
              </button>
              <button 
                className="btn btn-outline-light btn-lg"
                onClick={handleLearnMore}
              >
                <i className="bi bi-info-circle me-2"></i>
                En savoir plus
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Feature Modal */}
      <FeatureModal 
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        feature={selectedFeature}
      />
    </section>
  );
}
