import React, { useState } from 'react';
import { ArrowRight, Bell, CheckCircle, Heart, Pill, ShieldCheck } from '@phosphor-icons/react';

export function ReminderHero({ savedTime, onSave, onTryDemo }) {
  const [draftTime, setDraftTime] = useState(savedTime);
  const [confirmed, setConfirmed] = useState(false);

  function saveReminder(event) {
    event.preventDefault();
    onSave(draftTime);
    setConfirmed(true);
  }

  return (
    <section className="reminder-hero wrap" aria-labelledby="hero-title">
      <div className="hero-copy">
        <span className="eyebrow"><Heart size={16} weight="fill" aria-hidden="true" />Un quotidien plus serein</span>
        <h1 id="hero-title">Moins d’inquiétude.<br /><span>Plus de repères.</span></h1>
        <p>Des notifications pour vos prises, des alertes pour vos proches et les pharmacies de garde à portée de main.</p>
        <div className="hero-links">
          <button className="primary" onClick={onTryDemo}>Essayer les notifications <ArrowRight size={20} aria-hidden="true" /></button>
          <a className="button secondary" href="#pharmacies">Trouver une pharmacie</a>
        </div>
        <small>Une démo à explorer, à votre rythme.</small>
      </div>
      <div className="phone-stage">
        <form className="phone-screen" onSubmit={saveReminder} aria-label="Rappel de démonstration">
          <div className="phone-brand"><ShieldCheck weight="duotone" size={21} aria-hidden="true" /> MediPoche</div>
          <h2>Mon rappel</h2>
          <div className="phone-med">
            <Pill size={34} weight="duotone" aria-hidden="true" />
            <small>Médicament enregistré</small>
            <strong>Traitement habituel</strong>
          </div>
          <label htmlFor="hero-reminder-time">Heure du rappel</label>
          <input id="hero-reminder-time" type="time" required value={draftTime}
            onChange={event => { setDraftTime(event.target.value); setConfirmed(false); }} />
          <p className="phone-feedback" role="status">{confirmed ? 'Rappel enregistré pour ' + savedTime + '.' : 'Choisissez quand afficher votre rappel dans la démo.'}</p>
          <button className="primary" type="submit"><Bell size={19} aria-hidden="true" /> Enregistrer le rappel</button>
        </form>
        <div className="phone-note note-med" aria-hidden="true"><CheckCircle weight="fill" size={19} /> Déjà ajouté</div>
        <div className="phone-note note-time" aria-hidden="true"><Bell weight="duotone" size={21} /> {savedTime}</div>
      </div>
    </section>
  );
}
