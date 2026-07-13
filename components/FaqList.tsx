"use client";

import React, { useState } from "react";
import styles from "../app/page.module.css";

interface FaqItem {
  question: string;
  answer: React.ReactNode;
}

export default function FaqList() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs: FaqItem[] = [
    {
      question: "Co je to celková cena práce (dříve superhrubá mzda) a proč ji kalkulačka ukazuje?",
      answer: (
        <>
          <p>
            Celková cena práce (neformálně stále označovaná jako <strong>superhrubá mzda</strong>) vyjadřuje celkové měsíční náklady, které za vás zaměstnavatel musí zaplatit. Skládá se z vaší hrubé mzdy a povinných odvodů zaměstnavatele na sociální (24,8 %) a zdravotní pojištění (9 %).
          </p>
          <p>
            I když byla superhrubá mzda jako základ daně v roce 2021 zrušena, pro pochopení daňové zátěže je klíčová. Ukazuje totiž, kolik peněz za vaši práci z firemní pokladny skutečně odejde, než se z ní odkrojí daně a odvody na vaši čistou mzdu.
          </p>
        </>
      ),
    },
    {
      question: "Jak se liší sociální pojištění, zdravotní pojištění a daň z příjmu?",
      answer: (
        <>
          <p>
            Každá z těchto tří plateb končí v jiném fondu a slouží k jinému účelu:
          </p>
          <ul>
            <li><strong>Zdravotní pojištění (celkem 13,5 %):</strong> Jde přímo zdravotním pojišťovnám. Financuje lékařskou péči, nemocnice, operace a léky pro všechny občany.</li>
            <li><strong>Sociální pojištění (celkem 31,9 %):</strong> Jde do rozpočtu Ministerstva práce a sociálních věcí. Financuje starobní a invalidní důchody, mateřské a rodičovské příspěvky a nemocenskou.</li>
            <li><strong>Daň z příjmu (15 % / 23 %):</strong> Putuje do státního rozpočtu a rozpočtů obcí a krajů. Financuje školství, policii, armádu, infrastrukturu (silnice, železnice) a chod státní správy.</li>
          </ul>
        </>
      ),
    },
    {
      question: "Jak funguje základní sleva na poplatníka a slevy na děti?",
      answer: (
        <>
          <p>
            Slevy na dani přímo snižují vypočtenou daň z příjmu:
          </p>
          <p>
            Každý zaměstnanec má nárok na <strong>slevu na poplatníka ve výši 2 570 Kč měsíčně</strong>. Pokud je vaše vypočtená daň např. 3 500 Kč, po odečtení slevy zaplatíte pouze 930 Kč.
          </p>
          <p>
            Pokud uplatňujete <strong>slevu na děti</strong> (1. dítě 1 267 Kč, 2. dítě 1 860 Kč, 3. a další 2 320 Kč měsíčně) a vaše daň klesne pod nulu, stát vám rozdíl nevymaže, ale naopak jej doplatí na účet v podobě <strong>daňového bonusu</strong>. Vaše čistá mzda pak může být dokonce vyšší než mzda hrubá.
          </p>
        </>
      ),
    },
    {
      question: "Odkud pocházejí data o rozdělení státního rozpočtu?",
      answer: (
        <>
          <p>
            Data v kalkulačce vycházejí z poměrného rozdělení celkových veřejných výdajů České republiky, které zahrnují schválený zákon o státním rozpočtu a výdaje systému veřejného zdravotního pojištění spravovaného pojišťovnami (např. VZP).
          </p>
          <p>
            Kategorie jsou agregovány podle metodiky COFOG (klasifikace funkcí vládního sektoru) a odpovídají dlouhodobým strukturálním prioritám rozpočtu ČR. Data jsou pravidelně aktualizována s ohledem na aktuální rozpočtový rok.
          </p>
        </>
      ),
    },
  ];

  return (
    <div className={styles.faqList}>
      {faqs.map((faq, index) => {
        const isOpen = openIndex === index;
        return (
          <div
            key={index}
            className={`${styles.faqItem} ${isOpen ? styles.faqItemOpen : ""}`}
          >
            <button
              type="button"
              className={styles.faqQuestion}
              onClick={() => setOpenIndex(isOpen ? null : index)}
              aria-expanded={isOpen}
            >
              <span>{faq.question}</span>
              <span className={styles.faqIcon}>▼</span>
            </button>
            <div
              className={`${styles.faqAnswer} ${
                isOpen ? styles.faqAnswerOpen : ""
              }`}
            >
              <div className={styles.faqAnswerContent}>{faq.answer}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
