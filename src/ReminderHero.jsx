import React from 'react';
import { ArrowRight, Bell, CheckCircle, Heart, Pill, ShieldCheck } from '@phosphor-icons/react';

export function ReminderHero({ onTryDemo }) {
  return (
    <section className="reminder-hero wrap" aria-labelledby="hero-title">
      <div className="hero-copy">
        <span className="eyebrow"><Heart size={16} weight="fill" aria-hidden="true" />Un quotidien plus serein</span>
        <h1 id="hero-title">Mon comprimé,<br /><span>je l’ai pris ?</span></h1>
        <p>Un café, les clés, le bus à attraper… Et soudain, le doute. MediPoche vous rappelle l’heure de votre traitement et vous montre quand vous avez confirmé votre prise.</p>
        <div className="hero-links">
          <button className="primary" onClick={onTryDemo}>Essayer les notifications <ArrowRight size={20} aria-hidden="true" /></button>
          <a className="button secondary" href="#pharmacies">Trouver une pharmacie</a>
        </div>
        <small>Une démo à explorer, à votre rythme.</small>
      </div>
      <div className="phone-stage" role="img" aria-label="Exemple MediPoche. Rappel à 8 h, prise confirmée à 8 h 05.">
        <div className="phone-screen">
          <div className="phone-brand"><ShieldCheck weight="duotone" size={21} /> MediPoche</div>
          <div className="phone-heading">Ce matin</div>
          <div className="phone-med">
            <Pill size={44} weight="duotone" />
            <strong>Traitement habituel</strong>
            <span>Prise confirmée à</span>
            <time dateTime="08:05">08:05</time>
          </div>
        </div>
        <div className="phone-note note-time"><Bell weight="duotone" size={21} /> Rappel · 08:00</div>
        <div className="phone-note note-med"><CheckCircle weight="fill" size={21} /> Prise confirmée</div>
      </div>
    </section>
  );
}
