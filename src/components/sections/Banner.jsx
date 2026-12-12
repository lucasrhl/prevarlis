import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import posterDesktop from "../../assets/banner/banner-poster.jpg";
import posterMobile from "../../assets/banner/banner-poster-mobile.jpg";
import webmDesktop from "../../assets/banner/banner.webm";
import mp4Desktop from "../../assets/banner/banner.mp4";
import webmMobile from "../../assets/banner/banner-mobile.webm";
import mp4Mobile from "../../assets/banner/banner-mobile.mp4";
import "./Banner.css";

const MOBILE_QUERY = "(max-width: 767.98px)";

export default function Banner() {
  const videoRef = useRef(null);

  // Choix de la version de la vidéo une seule fois, au chargement de la page
  const [isMobile] = useState(() => window.matchMedia(MOBILE_QUERY).matches);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    // On ne lance pas la vidéo si le visiteur a réduit les animations
    // ou activé l'économiseur de données : l'image fixe reste affichée.
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const saveData = navigator.connection?.saveData === true;
    if (reduceMotion || saveData) return;

    video.muted = true; // indispensable pour l'autoplay
    // La vidéo se joue une seule fois puis reste sur sa dernière image (la poignée de main).
    // Si le navigateur refuse la lecture automatique, l'image de départ reste affichée.
    video.play().catch(() => {});
  }, []);

  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-media">
        <video
          ref={videoRef}
          className="hero-video"
          poster={isMobile ? posterMobile : posterDesktop}
          muted
          playsInline
          preload="auto"
          disablePictureInPicture
          aria-hidden="true"
          tabIndex={-1}
        >
          <source src={isMobile ? webmMobile : webmDesktop} type="video/webm" />
          <source src={isMobile ? mp4Mobile : mp4Desktop} type="video/mp4" />
        </video>
        <div className="hero-overlay" />
      </div>

      <div className="hero-content">
        <h1 id="hero-title">Votre courtier pour financer vos projets</h1>
        <p className="hero-lead">
          Prêt hypothécaire, rachat de soulte, regroupement de crédits : nous
          étudions votre situation et vous accompagnons à chaque étape.
        </p>
        <div className="hero-actions">
          <Link to="/contact" className="btn btn-brand btn-lg px-4">
            Nous contacter
          </Link>
        </div>
      </div>
    </section>
  );
}
