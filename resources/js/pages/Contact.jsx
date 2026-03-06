import React from "react";
import "../../js/styles/home.css";

export default function Contact() {
    return (
        <div className="home contact-page">
            <section className="contact-hero">
                <div className="contact-hero-inner">
                    <div className="section-header">
                        <h2>Contactez-nous</h2>
                        <p>Parlons de votre projet. Nous repondons rapidement et clairement.</p>
                    </div>
                    <div className="contact-hero-actions">
                        <button className="btn-primary">Prendre rendez-vous</button>
                        <button className="btn-secondary">Demander un devis</button>
                    </div>
                </div>
            </section>

            <section className="contact-content">
                <div className="contact-grid">
                    <div className="contact-cards">
                        <div className="contact-card">
                            <div className="contact-card-icon"><i className="fas fa-phone"></i></div>
                            <h3>Telephone</h3>
                            <p>+225 00 00 00 00</p>
                            <span>Lu - Ve, 08:00 - 18:00</span>
                        </div>
                        <div className="contact-card">
                            <div className="contact-card-icon"><i className="fas fa-envelope"></i></div>
                            <h3>Email</h3>
                            <p>contact@isdafrik.com</p>
                            <span>Support et demandes commerciales</span>
                        </div>
                        <div className="contact-card">
                            <div className="contact-card-icon"><i className="fas fa-map-marker-alt"></i></div>
                            <h3>Adresse</h3>
                            <p>Abidjan, Cote d'Ivoire</p>
                            <span>Plateau - Boulevard principal</span>
                        </div>
                    </div>

                    <div className="contact-form-card">
                        <h3>Envoyez un message</h3>
                        <p className="contact-form-subtitle">Nous vous recontactons sous 24-48h.</p>
                        <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
                            <div className="contact-form-row">
                                <div className="contact-field">
                                    <label htmlFor="contact-name">Nom complet</label>
                                    <input id="contact-name" type="text" placeholder="Votre nom" required />
                                </div>
                                <div className="contact-field">
                                    <label htmlFor="contact-email">Email</label>
                                    <input id="contact-email" type="email" placeholder="Votre email" required />
                                </div>
                            </div>
                            <div className="contact-form-row">
                                <div className="contact-field">
                                    <label htmlFor="contact-phone">Telephone</label>
                                    <input id="contact-phone" type="tel" placeholder="Votre numero" />
                                </div>
                                <div className="contact-field">
                                    <label htmlFor="contact-subject">Sujet</label>
                                    <input id="contact-subject" type="text" placeholder="Sujet" />
                                </div>
                            </div>
                            <div className="contact-field">
                                <label htmlFor="contact-message">Message</label>
                                <textarea id="contact-message" rows="5" placeholder="Decrivez votre besoin" required />
                            </div>
                            <div className="contact-form-actions">
                                <button className="btn-primary" type="submit">
                                    <i className="fas fa-paper-plane"></i> Envoyer
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </section>
        </div>
    );
}