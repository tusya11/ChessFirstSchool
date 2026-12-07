import { useMemo, useState } from "react";
import { Drawer } from "antd";
import { useMediaQuery } from "@mui/material";
import { holiday_prices } from "../NewPricePage/consts";

import NewPayment from "../../components/NewPayment/NewPayment";
import "./HolidaysWithGrandmasters.scss";

const CalendarIcon = () => (
  <span className="icon" aria-hidden="true">
    📅
  </span>
);

const RubleIcon = () => (
  <span className="icon" aria-hidden="true">
    ₽
  </span>
);

const HolidaysWithGrandmasters = () => {
  const isXS = useMediaQuery("(max-width: 700px)");

  const [isOpenDrawer, setIsOpenDrawer] = useState(false);
  const [tarif, setTarif] = useState({ id: 1 });

  const pricingOptions = useMemo(
    () => [
      {
        id: 1,
        title: "Видеозапись",
        description:
          "Изучайте материал в удобное время и возвращайтесь к ключевым моментам лекции.",
        descriptionNumber: 1,
        price: "1 000",
        price_rub: 1000,
      },
      {
        id: 2,
        title: "Онлайн-лекция",
        description:
          "Участие в лекции Елены Томиловой в прямом эфире 12 декабря.",
        descriptionNumber: 2,
        price: "1 200",
        price_rub: 1200,
      },
    ],
    [],
  );

  const lectures = useMemo(
    () => [
      {
        id: 1,
        date: "12 декабря",
        title:
          "«Типовые идеи и их реализация для атаки при разносторонних рокировках»",
        speaker: "Елена Томилова",
        time: "12:00 по московскому времени",
        description:
          "Позиции с разносторонними рокировками — одни из самых динамичных в шахматах. Когда короли находятся на противоположных флангах, каждый темп имеет значение, а правильный выбор плана может определить исход партии.",
        details:
          "Лекция поможет лучше понять принципы атакующей игры, научиться оценивать перспективы наступления и находить эффективные решения в острых позициях.",
        color: "#464bff",
      },
    ],
    [],
  );

  const lectureTopics = [
    {
      id: 1,
      icon: "⚔️",
      title: "План атаки",
      description:
        "Оценка позиции и выбор направления атаки на короля соперника.",
    },
    {
      id: 2,
      icon: "♟️",
      title: "Пешечный штурм",
      description:
        "Продвижение пешек, вскрытие линий и создание слабостей в позиции соперника.",
    },
    {
      id: 3,
      icon: "⚡",
      title: "Инициатива и темп",
      description: "Как опередить соперника в атаке и не потерять инициативу.",
    },
    {
      id: 4,
      icon: "🎯",
      title: "Реализация атаки",
      description:
        "Координация фигур, тактические возможности и переход от идеи к конкретным ходам.",
    },
  ];

  const handleChooseVariant = (option) => {
    setTarif({
      id: option.id,
      title: option.title,
      price: option.price_rub,
    });

    setIsOpenDrawer(true);
  };

  return (
    <>
      <div className="holidays-page-modern">
        {/* Первый экран */}
        <header className="hero-section">
          <div className="hero-content">
            <div className="title-container">
              <h1 className="main-title">
                Шахматная лекция с{" "}
                <span className="title-highlight">Еленой Томиловой</span>
              </h1>

              <p className="hero-subtitle">
                Типовые идеи и их реализация для атаки при разносторонних
                рокировках.
              </p>
            </div>

            <div className="hero-stats">
              {lectures.map((lecture) => (
                <div className="hero-stat-group" key={lecture.id}>
                  <div className="stat-item">
                    <div className="stat-number">{lecture.date}</div>

                    <div className="stat-label">{lecture.time}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </header>

        {/* О лекции */}
        <section className="section-header">
          <h2>Искусство шахматной атаки</h2>

          <p>
            Как построить эффективную атаку, захватить инициативу и опередить
            соперника при разносторонних рокировках?
          </p>
        </section>

        {/* Карточка лектора */}
        <section className="grandmasters-grid">
          {lectures.map((lecture) => (
            <article
              className="gm-card"
              key={lecture.id}
              style={{
                "--card-color": lecture.color,
              }}
            >
              <div className="card-header-modern">
                <div className="gm-header-content">
                  <div className="gm-avatar-container">
                    <div
                      className="gm-avatar"
                      style={{
                        backgroundColor: lecture.color,
                      }}
                      aria-hidden="true"
                    >
                      <span className="avatar-initials">
                        {lecture.speaker
                          .split(" ")
                          .map((part) => part[0])
                          .join("")}
                      </span>
                    </div>
                  </div>

                  <div className="gm-info">
                    <h3 className="gm-name">{lecture.speaker}</h3>

                    <div className="gm-meta">
                      <div className="gm-meta-item lecture-count">
                        <CalendarIcon />
                        <span>{lecture.date}</span>
                      </div>
                    </div>

                    <p className="gm-title">{lecture.time}</p>
                  </div>
                </div>
              </div>

              <div className="card-body-modern">
                <h4 className="lecture-main-title">{lecture.title}</h4>

                <p className="gm-description-modern">{lecture.description}</p>

                <div className="teaching-style">
                  <h4>Практическая польза</h4>

                  <p>{lecture.details}</p>
                </div>
              </div>
            </article>
          ))}
        </section>

        {/* Ключевые темы */}
        <section className="program-details">
          <div className="section-header">
            <h2>Ключевые идеи атакующей игры</h2>

            <p>От оценки позиции до практической реализации атаки.</p>
          </div>

          <div className="details-grid">
            {lectureTopics.map((topic) => (
              <article className="detail-card" key={topic.id}>
                <div className="detail-icon" aria-hidden="true">
                  {topic.icon}
                </div>

                <h3>{topic.title}</h3>

                <p>{topic.description}</p>
              </article>
            ))}
          </div>
        </section>

        {/* Тарифы */}
        <section className="pricing-section">
          <div className="section-header">
            <h2>Выберите формат участия</h2>

            <p>
              Присоединяйтесь к прямому эфиру или изучайте материал в записи.
            </p>
          </div>

          <div className="pricing-cards">
            {pricingOptions.map((option) => (
              <article key={option.id} className="pricing-card">
                <div className="pricing-card-header">
                  <h3 className="pricing-title">{option.title}</h3>

                  <p className="pricing-description">{option.description}</p>
                </div>

                <div className="pricing-card-body">
                  <div className="current-price-block">
                    <span className="price-value">
                      {option.price}
                      <RubleIcon />
                    </span>
                  </div>

                  <button
                    type="button"
                    className="pricing-button"
                    onClick={() => handleChooseVariant(option)}
                  >
                    {option.id === 1
                      ? "Купить видеозапись"
                      : "Записаться на лекцию"}
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Финальный призыв к действию */}
        <section className="program-details">
          <div className="final-cta">
            <div className="cta-content">
              <h3>Развивайте своё атакующее мышление</h3>

              <p>
                Присоединяйтесь к лекции Елены Томиловой 12 декабря в 12:00 по
                московскому времени.
              </p>

              <button
                type="button"
                className="cta-button-modern"
                onClick={() => handleChooseVariant(pricingOptions[1])}
              >
                Записаться на онлайн-лекцию
              </button>
            </div>

            <div className="cta-decoration">
              <span className="chess-icon">♞</span>
            </div>
          </div>
        </section>
      </div>

      <Drawer
        placement="right"
        width={isXS ? "100%" : "50%"}
        onClose={() => setIsOpenDrawer(false)}
        open={isOpenDrawer}
        styles={{
          header: {
            display: "flex",
            marginLeft: "auto",
            border: "none",
          },
        }}
        className="new-price-page__drawer"
      >
        <NewPayment payment={holiday_prices} tarif={tarif} />
      </Drawer>
    </>
  );
};

export default HolidaysWithGrandmasters;
