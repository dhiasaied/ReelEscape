import React from 'react';
import Modal from './Modal';

export default function FeatureModal({ isOpen, onClose, feature }) {
  if (!feature) return null;

  const getFeatureDetails = (featureIndex) => {
    const details = {
      0: {
        title: "Regardez ReelEscape sur votre TV",
        icon: "bi-tv",
        color: "#6ea8fe",
        description: "Profitez d'une expérience de streaming optimale sur tous vos écrans",
        features: [
          "Compatible avec Smart TV, PlayStation, Xbox",
          "Support Chromecast, Apple TV, lecteur Blu-ray",
          "Interface adaptée pour grand écran",
          "Qualité 4K Ultra HD disponible",
          "Contrôle via télécommande ou smartphone"
        ],
        additionalInfo: "Transformez votre salon en véritable cinéma maison avec ReelEscape. Notre application est optimisée pour offrir la meilleure qualité d'image et de son sur tous vos appareils connectés."
      },
      1: {
        title: "Téléchargez vos films pour les regarder hors connexion",
        icon: "bi-download",
        color: "#4ecdc4",
        description: "Emportez vos contenus préférés partout, même sans connexion internet",
        features: [
          "Téléchargement en qualité HD et 4K",
          "Stockage local sécurisé",
          "Synchronisation automatique entre appareils",
          "Gestion intelligente de l'espace de stockage",
          "Disponible sur mobile, tablette et ordinateur"
        ],
        additionalInfo: "Voyagez en toute sérénité ! Téléchargez vos films et séries préférés avant de partir et profitez-en même dans l'avion, le train ou les zones sans réseau."
      },
      2: {
        title: "Où que vous soyez",
        icon: "bi-globe",
        color: "#45b7d1",
        description: "Accédez à votre bibliothèque personnelle depuis n'importe quel appareil",
        features: [
          "Synchronisation en temps réel",
          "Reprise de lecture automatique",
          "Profils personnalisés par utilisateur",
          "Recommandations adaptées",
          "Interface responsive et intuitive"
        ],
        additionalInfo: "Votre bibliothèque vous suit partout ! Commencez un film sur votre TV, continuez sur votre smartphone dans les transports, et terminez sur votre tablette au lit."
      },
      3: {
        title: "Créez des profils pour les enfants",
        icon: "bi-person-badge",
        color: "#96ceb4",
        description: "Un espace sécurisé et adapté pour le divertissement des plus jeunes",
        features: [
          "Contenu filtré par âge",
          "Interface colorée et ludique",
          "Contrôle parental avancé",
          "Contenus éducatifs sélectionnés",
          "Limitation du temps d'écran"
        ],
        additionalInfo: "Offrez à vos enfants un environnement de divertissement sûr et éducatif. Nos algorithmes sélectionnent automatiquement des contenus adaptés à leur âge et à leurs centres d'intérêt."
      }
    };
    return details[featureIndex] || details[0];
  };

  const featureDetails = getFeatureDetails(feature.index);

  return (
    <Modal 
      isOpen={isOpen} 
      onClose={onClose} 
      title={featureDetails.title}
      size="lg"
    >
      <div className="feature-modal-content">
        {/* Header with icon and description */}
        <div className="feature-modal-header">
          <div 
            className="feature-modal-icon"
            style={{ '--icon-color': featureDetails.color }}
          >
            <i className={`bi ${featureDetails.icon}`}></i>
          </div>
          <p className="feature-modal-description">{featureDetails.description}</p>
        </div>

        {/* Features list */}
        <div className="feature-modal-features">
          <h4>Fonctionnalités incluses :</h4>
          <ul className="feature-list">
            {featureDetails.features.map((feature, index) => (
              <li key={index} className="feature-item">
                <i className="bi bi-check-circle-fill feature-check"></i>
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Additional information */}
        <div className="feature-modal-info">
          <h4>En savoir plus :</h4>
          <p>{featureDetails.additionalInfo}</p>
        </div>

        {/* Call to action */}
        <div className="feature-modal-cta">
          <button 
            className="btn btn-primary btn-lg"
            onClick={onClose}
          >
            <i className="bi bi-check-lg me-2"></i>
            Compris !
          </button>
        </div>
      </div>
    </Modal>
  );
}
