"use client";

import { type FormEvent, useEffect, useState } from "react";

import { siteData } from "@/lib/site-data";

type LandingPageProps = {
  year: number;
};

export function LandingPage({ year }: LandingPageProps) {
  const [navOpen, setNavOpen] = useState(false);
  const [submitMessage, setSubmitMessage] = useState("");

  useEffect(() => {
    const revealItems = Array.from(document.querySelectorAll<HTMLElement>(".reveal"));

    if (!revealItems.length) {
      return;
    }

    if (
      typeof window === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      typeof IntersectionObserver === "undefined"
    ) {
      revealItems.forEach((item) => item.classList.add("visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.18 },
    );

    revealItems.forEach((item) => observer.observe(item));

    return () => observer.disconnect();
  }, []);

  function handleFormSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitMessage(
      "预约信息已记录在演示页面中。若要正式使用，我可以继续帮你接入提交功能。",
    );
    setNavOpen(false);
  }

  return (
    <>
      <header className="site-header">
        <div className="container nav">
          <a className="brand" href="#top" aria-label={siteData.brand.ariaLabel}>
            <span className="brand-badge" aria-hidden="true">
              🐥
            </span>
            <span>
              <strong className="brand-title">{siteData.brand.title}</strong>
              <span className="brand-subtitle">{siteData.brand.subtitle}</span>
            </span>
          </a>
          <button
            className="nav-toggle"
            type="button"
            aria-label={siteData.navToggleLabel}
            aria-expanded={navOpen}
            onClick={() => setNavOpen((current) => !current)}
          >
            ☰
          </button>
          <nav className={`nav-links${navOpen ? " open" : ""}`} aria-label={siteData.navAriaLabel}>
            {siteData.navigation.map((item) => (
              <a key={item.href} href={item.href} onClick={() => setNavOpen(false)}>
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <div className="container hero-grid">
            <div className="hero-copy">
              <span className="eyebrow">{siteData.hero.eyebrow}</span>
              <h1>
                {siteData.hero.titleLines[0]}
                <br />
                {siteData.hero.titleLines[1]}
              </h1>
              <p>{siteData.hero.description}</p>
              <div className="hero-actions">
                {siteData.hero.actions.map((action) => (
                  <a key={action.href} className={`button ${action.className}`} href={action.href}>
                    {action.label}
                  </a>
                ))}
              </div>
              <div className="hero-stats">
                {siteData.hero.stats.map((stat) => (
                  <article key={stat.label} className="stat-card">
                    <strong>{stat.value}</strong>
                    <span>{stat.label}</span>
                  </article>
                ))}
              </div>
            </div>

            <div className="hero-art" aria-hidden="true">
              <div className="float-card top">
                <strong>{siteData.hero.floatCards.top.title}</strong>
                <span>{siteData.hero.floatCards.top.text}</span>
              </div>
              <div className="hero-card main">
                <div className="pet-visual">
                  <span className="bubble one"></span>
                  <span className="bubble two"></span>
                  <span className="bubble three"></span>
                  <div className="pet">
                    <div className="pet-ear left"></div>
                    <div className="pet-ear right"></div>
                    <div className="pet-head"></div>
                    <div className="foam"></div>
                    <div className="pet-eye left"></div>
                    <div className="pet-eye right"></div>
                    <div className="pet-nose"></div>
                    <div className="pet-mouth"></div>
                    <div className="pet-cheek left"></div>
                    <div className="pet-cheek right"></div>
                    <div className="pet-body"></div>
                    <div className="pet-tail"></div>
                    <div className="pet-leg one"></div>
                    <div className="pet-leg two"></div>
                    <div className="pet-leg three"></div>
                    <div className="pet-leg four"></div>
                  </div>
                </div>
              </div>
              <div className="float-card bottom">
                <strong>{siteData.hero.floatCards.bottom.title}</strong>
                <span>{siteData.hero.floatCards.bottom.text}</span>
              </div>
            </div>
          </div>
        </section>

        <section id="services">
          <div className="container">
            <div className="section-head reveal">
              <div>
                <span className="eyebrow">{siteData.services.eyebrow}</span>
                <h2>{siteData.services.title}</h2>
              </div>
              <p>{siteData.services.description}</p>
            </div>

            <div className="cards-3">
              {siteData.services.items.map((item) => (
                <article key={item.title} className="card reveal">
                  <div className="card-icon">{item.icon}</div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  <div className="service-tags">
                    {item.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="why-us">
          <div className="container">
            <div className="highlight">
              <article className="card photo-card reveal">
                <span className="eyebrow">{siteData.whyUs.photo.eyebrow}</span>
                <h2 className="photo-card-title">{siteData.whyUs.photo.title}</h2>
                <div className="paw-cluster"></div>
                <div className="caption">
                  <strong>{siteData.whyUs.photo.captionTitle}</strong>
                  <p>{siteData.whyUs.photo.captionText}</p>
                </div>
              </article>

              <article className="card reveal">
                <span className="eyebrow">{siteData.whyUs.eyebrow}</span>
                <h2 className="why-us-title">{siteData.whyUs.title}</h2>
                <ul className="checklist">
                  {siteData.whyUs.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            </div>
          </div>
        </section>

        <section id="pricing">
          <div className="container">
            <div className="section-head reveal">
              <div>
                <span className="eyebrow">{siteData.pricing.eyebrow}</span>
                <h2>{siteData.pricing.title}</h2>
              </div>
              <p>{siteData.pricing.description}</p>
            </div>

            <div className="price-grid">
              {siteData.pricing.items.map((item) => (
                <article
                  key={item.title}
                  className={`price-card reveal${item.popular ? " popular" : ""}`}
                >
                  <span className="badge">{item.badge}</span>
                  <h3>{item.title}</h3>
                  <div className="price">{item.price}</div>
                  <p>{item.description}</p>
                  <ul className="price-list">
                    {item.features.map((feature) => (
                      <li key={feature}>{feature}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="reviews">
          <div className="container">
            <div className="section-head reveal">
              <div>
                <span className="eyebrow">{siteData.reviews.eyebrow}</span>
                <h2>{siteData.reviews.title}</h2>
              </div>
              <p>{siteData.reviews.description}</p>
            </div>

            <div className="review-grid">
              {siteData.reviews.items.map((item) => (
                <article key={item.name} className="review-card reveal">
                  <p>{item.quote}</p>
                  <div className="author">
                    <div className="avatar">{item.avatar}</div>
                    <div>
                      <strong>{item.name}</strong>
                      <span>{item.meta}</span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="contact">
          <div className="container">
            <div className="contact-grid">
              <article className="contact-card reveal">
                <span className="eyebrow">{siteData.contact.eyebrow}</span>
                <h2 className="contact-title">{siteData.contact.title}</h2>
                <p>{siteData.contact.description}</p>
                <div className="contact-list">
                  {siteData.contact.items.map((item) => (
                    <div key={item.label} className="contact-item">
                      <div className="card-icon contact-icon">{item.icon}</div>
                      <div>
                        <strong>{item.label}</strong>
                        <span>{item.text}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </article>

              <article className="form-card reveal">
                <span className="eyebrow">{siteData.form.eyebrow}</span>
                <h2 className="contact-title">{siteData.form.title}</h2>
                <form onSubmit={handleFormSubmit}>
                  <input
                    type="text"
                    name="owner"
                    placeholder="你的称呼"
                    aria-label="你的称呼"
                  />
                  <input
                    type="text"
                    name="pet"
                    placeholder="宠物名字 + 品种"
                    aria-label="宠物名字和品种"
                  />
                  <select name="service" aria-label="预约服务" defaultValue="">
                    {siteData.form.options.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                  <textarea
                    name="message"
                    placeholder="可以补充宠物体重、年龄、性格特点或希望预约的时间"
                    aria-label="补充信息"
                  />
                  <button className="button button-primary" type="submit">
                    {siteData.form.submitLabel}
                  </button>
                </form>
                {submitMessage ? (
                  <p className="form-status" role="status" aria-live="polite">
                    {submitMessage}
                  </p>
                ) : null}
                <p className="form-note">{siteData.form.note}</p>
              </article>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container">
          <p>
            &copy; {year} {siteData.footer}
          </p>
        </div>
      </footer>
    </>
  );
}
