import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import '../../js/styles/home.css';

export default function Promotions(){
  const navigate = useNavigate();
  const [modalIndex, setModalIndex] = useState(null);
  const [promoZoom, setPromoZoom] = useState(1);
  const promoImages = [
    '/images/promotions/promo1.jpeg',
    '/images/promotions/promo2.jpeg',
    '/images/promotions/promo3.jpeg',
    '/images/promotions/promo4.jpeg',
    '/images/promotions/promo5.jpeg',
    '/images/promotions/promo6.jpeg',
  ];

  const promoImgRef = useRef(null);
  const lastTapRef = useRef(0);
  const [promoOrigin, setPromoOrigin] = useState('50% 50%');

  useEffect(() => {
    if (modalIndex !== null) document.body.classList.add('modal-open');
    else document.body.classList.remove('modal-open');
    return () => document.body.classList.remove('modal-open');
  }, [modalIndex]);

  return (
    <div className="home promotions-page">
      <section className="section-header">
        <h2>Promotion de {new Date().toLocaleString('fr-FR', { month: 'long' })}</h2>
        <p>Offres exclusives valables jusqu'au {new Date(new Date().getFullYear(), new Date().getMonth()+1, 0).getDate()} {new Date().toLocaleString('fr-FR', { month: 'long' })}</p>
        <p className="promo-instruction">Cliquez sur une image pour l'afficher en grand et souscrire.</p>
      </section>

      <div className="promo-grid cards">
        {promoImages.map((src, idx) => (
          <div key={idx} className="promo-image-card">
            <button className="promo-image-item" onClick={() => setModalIndex(idx)} aria-label={`Voir la promotion ${idx+1}`}>
              <img src={src} alt={`Promotion ${idx+1}`} style={{width:'100%',height:'280px',objectFit:'cover',borderRadius:8}} onError={(e)=>{e.target.style.background='#eee'; e.target.src=''}}/>
            </button>
            <div style={{padding:'12px', textAlign:'center'}}>
              <h3>Promotion {idx+1}</h3>
              <p style={{margin:0}}>Description rapide de la promotion et conditions.</p>
            </div>
          </div>
        ))}
      </div>

      {modalIndex !== null && (
        <div className="modal-overlay" onClick={() => setModalIndex(null)}>
          <div className="modal-content promo-modal" onClick={(e)=>e.stopPropagation()}>
            <button className="modal-close" onClick={() => setModalIndex(null)}>
              <i className="fas fa-times"></i>
            </button>
            <div
              className="modal-promo-figure"
              onWheel={(e) => {
                if (e.deltaMode !== 1) return;
                e.preventDefault();
                const step = 0.05;
                if (e.deltaY > 0) setPromoZoom((z) => Math.max(0.5, +(z - step).toFixed(2)));
                else setPromoZoom((z) => Math.min(3, +(z + step).toFixed(2)));
              }}
              onDoubleClick={(e) => {
                const img = promoImgRef.current;
                if (img) {
                  const rect = img.getBoundingClientRect();
                  const x = ((e.clientX - rect.left) / rect.width) * 100;
                  const y = ((e.clientY - rect.top) / rect.height) * 100;
                  setPromoOrigin(`${x}% ${y}%`);
                }
                setPromoZoom((z) => (z === 1 ? 2 : 1));
              }}
              onTouchEnd={(e) => {
                const now = Date.now();
                const touch = e.changedTouches && e.changedTouches[0];
                if (now - lastTapRef.current < 300) {
                  if (touch && promoImgRef.current) {
                    const rect = promoImgRef.current.getBoundingClientRect();
                    const x = ((touch.clientX - rect.left) / rect.width) * 100;
                    const y = ((touch.clientY - rect.top) / rect.height) * 100;
                    setPromoOrigin(`${x}% ${y}%`);
                  }
                  setPromoZoom((z) => (z === 1 ? 2 : 1));
                  lastTapRef.current = 0;
                } else lastTapRef.current = now;
              }}
            >
              <img
                ref={promoImgRef}
                src={promoImages[modalIndex]}
                alt={`Promo ${modalIndex+1}`}
                className="modal-promo-img"
                style={{ transform: `scale(${promoZoom})`, transformOrigin: promoOrigin }}
                onError={(e)=>{e.target.style.background='#eee'; e.target.src=''}}
              />
            </div>
            <div className="modal-promo-actions">
              <button className="btn-primary" onClick={() => navigate('/contact')}>Souscrire</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
