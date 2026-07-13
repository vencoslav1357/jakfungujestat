"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import styles from "./EducationalHub.module.css";
import { educationalCategories } from "@/lib/educationalData";

export default function EducationalHub() {
  const [scrollY, setScrollY] = useState(0);

  // Parallax scroll listener to feed CSS variable for background parallax
  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section id="vzdelani" className={styles.hubSection}>
      {/* Parallax Background Glows */}
      <div 
        className={styles.parallaxBg} 
        style={{ transform: `translateY(${scrollY * 0.15}px)` }}
      />
      
      <div className={styles.sectionHeader}>
        <span className={styles.sectionBadge}>Studijní rozcestník</span>
        <h2>Vyber si téma, které tě zajímá</h2>
        <p>
          Ekonomické a občanské pojmy srozumitelně. Zjisti, jak fungují pilíře českého státu, 
          jak se přerozdělují tvé daně a jak se rozhoduje o naší zemi.
        </p>
      </div>

      <div className={styles.cardsGrid}>
        {educationalCategories.map((category, catIdx) => (
          <div
            key={category.id}
            className={`${styles.categoryCard} glass-panel`}
            style={{
              animationDelay: `${catIdx * 0.15}s`,
              borderTop: `4px solid var(${category.colorVar})`,
            }}
          >
            <div className={styles.cardHeader}>
              <span className={styles.icon}>{category.icon}</span>
              <h3>{category.title}</h3>
            </div>
            
            <p className={styles.description}>{category.description}</p>
            
            <div className={styles.divider} />
            
            <div className={styles.topicsList}>
              {category.topics.map((topic) => (
                <Link
                  key={topic.id}
                  href={`/tema/${topic.id}`}
                  className={styles.topicLink}
                >
                  <span className={styles.topicIcon}>{topic.icon}</span>
                  <div className={styles.topicText}>
                    <span className={styles.topicTitle}>{topic.title}</span>
                    <span className={styles.topicSub}>{topic.shortDescription}</span>
                  </div>
                  <span className={styles.arrow}>&rarr;</span>
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
