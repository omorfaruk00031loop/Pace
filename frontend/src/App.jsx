
import React from "react";
import {
  Activity,
  ArrowRight,
  MapPin,
  Timer,
  Trophy,
  Menu
} from "lucide-react";

export default function App() {
  return (
    <div className="website">

      <nav className="navbar">
        <a className="logo" href="#">
          PACE<span>.</span>
        </a>

        <div className="nav-links">
          <a href="#features">Features</a>
          <a href="#about">About</a>
          <a href="#start">Get Started</a>
        </div>

        <div className="nav-actions">
          <button className="login-btn">Log In</button>
          <button className="signup-btn">Sign Up</button>
        </div>

        <Menu className="mobile-menu" />
      </nav>

      <main>
        <section className="hero" id="about">
          <div className="hero-content">
            <span className="eyebrow">
              YOUR RUN. YOUR JOURNEY.
            </span>

            <h1>
              Run Beyond
              <br />
              <span>Limits.</span>
            </h1>

            <p className="tagline">
              Run = Chasing Endorphins
              <br />
              Exploring Miles
            </p>

            <p className="description">
              Track your runs, understand your performance,
              set new goals and discover what you are capable of.
            </p>

            <div className="hero-buttons" id="start">
              <button className="primary-btn">
                Start Your Journey
                <ArrowRight size={18} />
              </button>

              <button className="secondary-btn">
                Explore Features
              </button>
            </div>

            <div className="hero-note">
              <Activity size={17} />
              Every mile makes you stronger.
            </div>
          </div>

          <div className="hero-visual">
            <div className="visual-glow"></div>

            <div className="runner-card">
              <div className="card-top">
                <span>YOUR RUNNING SPACE</span>
                <Activity size={20} />
              </div>

              <div className="runner-icon">🏃</div>

              <h2>Keep Moving.</h2>
              <p>One step at a time.</p>

              <div className="stats">
                <div>
                  <MapPin size={18} />
                  <strong>Distance</strong>
                  <span>Track every KM</span>
                </div>

                <div>
                  <Timer size={18} />
                  <strong>Time</strong>
                  <span>Measure progress</span>
                </div>

                <div>
                  <Trophy size={18} />
                  <strong>Goals</strong>
                  <span>Achieve more</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="features" id="features">
          <div className="section-heading">
            <span>WHY PACE?</span>
            <h2>Everything you need to run smarter.</h2>
            <p>
              Your running activities, goals and progress
              in one place.
            </p>
          </div>

          <div className="feature-grid">
            <article className="feature-card">
              <MapPin />
              <h3>Run Tracking</h3>
              <p>Track distance, duration, pace and speed.</p>
            </article>

            <article className="feature-card">
              <Activity />
              <h3>Smart Insights</h3>
              <p>Understand your running performance.</p>
            </article>

            <article className="feature-card">
              <Trophy />
              <h3>Goals & Rewards</h3>
              <p>Set goals and celebrate every achievement.</p>
            </article>
          </div>
        </section>
      </main>

      <footer>
        <a className="logo" href="#">PACE<span>.</span></a>
        <p>Run = Chasing Endorphins · Exploring Miles</p>
        <span>© 2026 Pace. All rights reserved.</span>
      </footer>

    </div>
  );
}
