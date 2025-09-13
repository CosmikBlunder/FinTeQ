import React from 'react'

const PayIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="24" height="24" rx="6" fill="#071126"/><path d="M6 10h12" stroke="#6ee7b7" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/><path d="M6 14h12" stroke="#58c6ff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg>
)

const AnalyticsIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="24" height="24" rx="6" fill="#071126"/><path d="M7 16V10M12 16V7M17 16V13" stroke="#6ee7b7" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg>
)

const LoanIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="24" height="24" rx="6" fill="#071126"/><path d="M8 12h8M8 16h8M10 8h4" stroke="#58c6ff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg>
)

const Feature = ({title, desc, Icon}) => (
  <div className="feature-card">
    <div style={{marginBottom:8}}><Icon /></div>
    <h3>{title}</h3>
    <p>{desc}</p>
  </div>
)

export default function Features(){
  return (
    <section className="features">
      <Feature Icon={PayIcon} title="Payments" desc="Fast, secure payments with programmable APIs." />
      <Feature Icon={AnalyticsIcon} title="Analytics" desc="AI-driven insights for smarter decisions." />
      <Feature Icon={LoanIcon} title="Lending" desc="Transparent credit with flexible terms." />
    </section>
  )
}
