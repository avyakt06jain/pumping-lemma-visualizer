import React from 'react';
import { motion } from 'framer-motion';

export default function LanguageSelector({ languages, selectedId, onSelect }) {
  return (
    <section className="language-selector">
      <div className="section-label">Choose a Language</div>
      <div className="language-selector__grid">
        {languages.map((lang, index) => (
          <motion.div
            key={lang.id}
            className={`glass-card lang-card ${selectedId === lang.id ? 'lang-card--active' : ''}`}
            onClick={() => onSelect(lang.id)}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05, duration: 0.35 }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px' }}>
              <div className="lang-card__name">{lang.name}</div>
              <span className={`badge ${lang.isRegular ? 'badge-regular' : 'badge-nonregular'}`}>
                {lang.isRegular ? '✓ Regular' : '✗ Non-Regular'}
              </span>
            </div>
            <div className="lang-card__formal">{lang.formal}</div>
            <div className="lang-card__desc">{lang.description}</div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
