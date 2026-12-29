"use client";

import { useState } from "react";

export default function Home() {
  const [sent, setSent] = useState(false);

  return (
    <main className="page">
      <div className="glow glowOne" />
      <div className="glow glowTwo" />

      <nav className="nav">
        <a className="brand" href="#top" aria-label="Главная">
          <span className="brandMark">✦</span>
          <span>ВМЕСТЕ</span>
        </a>
        <span className="navNote">Встреча поколений</span>
      </nav>

      <section className="hero" id="top">
        <span className="peek peekPig" aria-hidden="true">🐽</span>
        <span className="peek peekEyes" aria-hidden="true">👀</span>
        <div className="eyebrow"><span /> ОСОБЕННАЯ ВСТРЕЧА <span /></div>
        <h1>Ваш опыт.<br /><em>Наша сила.</em></h1>
        <p className="lead">
          Приглашаем людей в возрасте <strong>от 40 до 70 лет</strong>
          на тёплую и содержательную презентацию о роли старшего поколения
          в современном обществе.
        </p>
        <div className="eventCard">
          <div className="eventIcon">✧</div>
          <div>
            <div className="eventLabel">ТЕМА ПРЕЗЕНТАЦИИ</div>
            <h2>Польза старшего поколения<br />в современном обществе</h2>
          </div>
          <span className="cardDoodle" aria-hidden="true">◉</span>
        </div>

        <div className="actions">
          <a className="primaryButton" href="#details">Узнать подробности <span>↗</span></a>
          <span className="smallNote">Ваше мнение и жизненный опыт важны</span>
        </div>
      </section>

      <section className="why" id="details">
        <div className="sectionTop">
          <span className="kicker">ПОЧЕМУ ЭТО ВАЖНО</span>
          <span className="line" />
        </div>
        <div className="features">
          <article className="feature">
            <span className="featureNumber">01</span>
            <h3>Жизненный опыт</h3>
            <p>Знания и опыт старшего поколения помогают находить решения и передавать мудрость.</p>
            <span className="featureDoodle" aria-hidden="true">🐽</span>
          </article>
          <article className="feature">
            <span className="featureNumber">02</span>
            <h3>Связь поколений</h3>
            <p>Общение помогает лучше понимать друг друга и объединяет людей разных возрастов.</p>
            <span className="featureDoodle faceDoodle" aria-hidden="true">◉‿◉</span>
          </article>
          <article className="feature">
            <span className="featureNumber">03</span>
            <h3>Активная жизнь</h3>
            <p>Идеи, участие и инициатива людей старшего возраста делают общество разнообразнее.</p>
            <span className="featureDoodle" aria-hidden="true">✦</span>
          </article>
        </div>
      </section>

      <section className="invite">
        <div className="inviteOrnament">✳</div>
        <span className="kicker">БУДЕМ РАДЫ ВАС ВИДЕТЬ</span>
        <h2>Ваше присутствие<br /><em>имеет значение.</em></h2>
        <p>Приходите поделиться мыслями, познакомиться и стать частью важного разговора.</p>
        <div className="detailsGrid">
          <div><span>ДАТА</span><strong>Уточняется</strong></div>
          <div><span>ВРЕМЯ</span><strong>Уточняется</strong></div>
          <div><span>МЕСТО</span><strong>Уточняется</strong></div>
        </div>
        <button className="primaryButton" onClick={() => setSent(true)}>
          {sent ? "Спасибо за интерес!" : "Я заинтересован(а)"} <span>↗</span>
        </button>
        {sent && <p className="success">Отлично! Для подтверждения участия свяжитесь с организатором.</p>}
        <p className="contact">Контакты организатора: <strong><a href="mailto:alexmarkelowbs@gmail.com">alexmarkelowbs@gmail.com</a></strong></p>
      </section>

      <footer>
        <span className="brandMark">✦</span>
        <span>ВМЕСТЕ — убьем ценность пенсионеров</span>
        <span className="copyright">© 2026</span>
      </footer>
    </main>
  );
}
