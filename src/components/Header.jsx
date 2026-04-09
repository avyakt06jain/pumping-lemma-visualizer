import React from 'react';

export default function Header() {
  return (
    <header className="header">
      <div className="header__icon">∞</div>
      <h1 className="header__title">Pumping Lemma Visualizer</h1>
      <p className="header__subtitle">
        An interactive tool to explore how the Pumping Lemma proves certain languages 
        are not regular. Select a language, decompose a string, and watch the pumping in action.
      </p>
    </header>
  );
}
