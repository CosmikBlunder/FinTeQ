import React from 'react'
import './hero.css'
import Logo from '../logo.svg'

export default function Hero(){
  return (
    <header className="hero">
      <nav className="nav">
        <div className="brand"><img src={Logo} alt="Finex" style={{height:36,marginRight:10}}/>Finex</div>
        <div className="nav-links">
          <a>Products</a>
          <a>Solutions</a>
          <a>Pricing</a>
          <a>Contact</a>
        </div>
      </nav>

      <div className="hero-grid">
        <div className="hero-left">
          <h1>Banking reimagined — simple, beautiful, powerful</h1>
          <p>Finex brings payments, credit and analytics together with elegant UX and AI-driven insights.</p>
          <div className="cta">
            <button className="primary">Get Started</button>
            <button className="ghost">Request Demo</button>
          </div>
        </div>

        <div className="hero-card">
          <div className="card-top">
            <div className="badge">New</div>
            <div className="price">Finex Pro</div>
          </div>
          <div className="card-body">
            <div className="stat"><strong>$0.50</strong><span> per 1k txns</span></div>
            <div className="stat muted">AI risk scoring included</div>
          </div>
        </div>
      </div>
    </header>
  )
}
