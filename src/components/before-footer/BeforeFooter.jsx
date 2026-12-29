import React from "react";
import "./BeforeFooter.scss";
import { LuFlower2 } from "react-icons/lu";
import { LuTruck } from "react-icons/lu";
import { LuShieldCheck } from "react-icons/lu";
import { LuHeadphones } from "react-icons/lu";

const benefits = [
  {
    title: "QUALITE PREMIUM",
    description: (
      <>
        Sélection de saris en soie
        <br />
        et bijoux artisanaux
      </>
    ),
    Icon: LuFlower2,
  },
  {
    title: "LIVRAISON RAPIDE",
    description: (
      <>
        Offre de 80€ d'achat
        <br />
        en France
      </>
    ),
    Icon: LuTruck,
  },
  {
    title: "PAIEMENT SECURISE",
    description: (
      <>
        Paiement 100% sécurisé
        <br />
        CB, PayPal, Apple Pay
      </>
    ),
    Icon: LuShieldCheck,
  },
  {
    title: "SERVICE CLIENT",
    description: (
      <>
        À votre écoute du lundi
        <br />
        au vendredi
      </>
    ),
    Icon: LuHeadphones,
  },
];

const BeforeFooter = () => {
  return (
    <section className="parent b_f_parent" aria-label="Nos avantages">
      <div className="cont b_f_cont">
        {benefits.map(({ title, description, Icon }) => (
          <article className="b_f_item" key={title}>
            <Icon className="b_f_icon" aria-hidden="true" />
            <div className="b_f_text">
              <h3>{title}</h3>
              <p>{description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default BeforeFooter;
