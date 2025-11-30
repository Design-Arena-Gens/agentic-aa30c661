'use client';
import { useState } from 'react';
import styles from './page.module.css';

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const storySlides = [
    {
      text: "एक था तोता मिट्ठू प्यारा,",
      subtext: "रंग बिरंगा न्यारा न्यारा।",
      emoji: "🦜",
      bg: "#FFE5B4"
    },
    {
      text: "बंदर मोनू, खरगोश गुड्डू,",
      subtext: "तीनों मिलकर खेलें कुद-कूद।",
      emoji: "🐵🐰",
      bg: "#E0F7FA"
    },
    {
      text: "जंगल में मिला एक रत्न चमकीला,",
      subtext: "देखो कैसा है ये नीला!",
      emoji: "💎",
      bg: "#F3E5F5"
    },
    {
      text: "तोता बोला - 'मेरा है ये!'",
      subtext: "बंदर चिल्लाया - 'नहीं, मेरा!'",
      emoji: "😤",
      bg: "#FFEBEE"
    },
    {
      text: "गुड्डू बोला - 'रुको दोस्तों,",
      subtext: "झगड़ा क्यों? हम हैं सब अपने!'",
      emoji: "✋",
      bg: "#FFF9C4"
    },
    {
      text: "तीनों ने मिलकर सोचा,",
      subtext: "दोस्ती है सबसे बड़ा खज़ाना!",
      emoji: "🤝",
      bg: "#C8E6C9"
    },
    {
      text: "रत्न को पेड़ पर सजाया,",
      subtext: "साथ मिलकर खुशियाँ मनाया!",
      emoji: "🌟",
      bg: "#FFCCBC"
    },
    {
      text: "याद रखो ये बात प्यारी,",
      subtext: "दोस्ती है सबसे न्यारी! ❤️",
      emoji: "🎉",
      bg: "#F8BBD0"
    }
  ];

  const nextSlide = () => {
    if (currentSlide < storySlides.length - 1) {
      setCurrentSlide(currentSlide + 1);
    }
  };

  const prevSlide = () => {
    if (currentSlide > 0) {
      setCurrentSlide(currentSlide - 1);
    }
  };

  const resetSlides = () => {
    setCurrentSlide(0);
    setIsPlaying(false);
  };

  const autoPlay = () => {
    setIsPlaying(true);
    let index = 0;
    const interval = setInterval(() => {
      index++;
      if (index >= storySlides.length) {
        clearInterval(interval);
        setIsPlaying(false);
        return;
      }
      setCurrentSlide(index);
    }, 4000); // 4 seconds per slide for ~40 second total
  };

  return (
    <div className={styles.container}>
      <div className={styles.phone}>
        <div
          className={styles.slide}
          style={{ backgroundColor: storySlides[currentSlide].bg }}
        >
          <div className={styles.emoji}>
            {storySlides[currentSlide].emoji}
          </div>
          <div className={styles.textContainer}>
            <h1 className={styles.mainText}>
              {storySlides[currentSlide].text}
            </h1>
            <p className={styles.subText}>
              {storySlides[currentSlide].subtext}
            </p>
          </div>
          <div className={styles.progress}>
            {storySlides.map((_, index) => (
              <div
                key={index}
                className={`${styles.progressBar} ${index === currentSlide ? styles.active : ''} ${index < currentSlide ? styles.completed : ''}`}
              />
            ))}
          </div>
        </div>

        <div className={styles.controls}>
          <button
            onClick={prevSlide}
            disabled={currentSlide === 0}
            className={styles.button}
          >
            ⬅️ पिछला
          </button>
          <button
            onClick={autoPlay}
            disabled={isPlaying}
            className={`${styles.button} ${styles.playButton}`}
          >
            {isPlaying ? '▶️ चल रहा है...' : '▶️ ऑटो प्ले'}
          </button>
          <button
            onClick={nextSlide}
            disabled={currentSlide === storySlides.length - 1}
            className={styles.button}
          >
            अगला ➡️
          </button>
        </div>
        <button
          onClick={resetSlides}
          className={`${styles.button} ${styles.resetButton}`}
        >
          🔄 फिर से शुरू करें
        </button>
      </div>

      <div className={styles.info}>
        <h2>📱 YouTube Shorts Story Poem</h2>
        <div className={styles.scriptBox}>
          <h3>पूरी कहानी:</h3>
          {storySlides.map((slide, index) => (
            <p key={index}>
              <strong>#{index + 1}:</strong> {slide.text}<br/>
              <em>{slide.subtext}</em>
            </p>
          ))}
        </div>
        <div className={styles.features}>
          <h3>✨ Features:</h3>
          <ul>
            <li>🦜 तोता, बंदर, खरगोश की प्यारी कहानी</li>
            <li>⏱️ 30-45 सेकंड YouTube Shorts के लिए</li>
            <li>🎭 हिंदी rhyming poem</li>
            <li>👶 Kids-friendly + funny + emotional</li>
            <li>❤️ सकारात्मक संदेश: दोस्ती सबसे बड़ी दौलत</li>
            <li>🎬 Voice-over के लिए छोटी lines</li>
            <li>🎨 Animation-ready format</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
