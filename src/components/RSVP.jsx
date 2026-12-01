import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Check, Mail, Send, Sparkles } from 'lucide-react'
import { weddingData } from '../data/weddingData'
import { LotusDivider, SectionHeader } from './RoyalDecor'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export default function RSVP({ language, t }) {
  const [form, setForm] = useState({
    name: '',
    email: '',
    guests: '2',
    attendance: 'accept',
    message: '',
  })
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }))
    }
  }

  const validate = () => {
    const next = {}
    if (!form.name.trim()) next.name = t.rsvp.errors.name
    if (!EMAIL_RE.test(form.email.trim())) next.email = t.rsvp.errors.email
    if (!form.attendance) next.attendance = t.rsvp.errors.attendance
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validate()) return
    setSubmitting(true)

    try {
      if (weddingData.rsvpEndpoint) {
        await fetch(weddingData.rsvpEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(form),
        })
      }
    } catch {
      // Keep confirmation graceful even when no remote RSVP endpoint is connected.
    } finally {
      setSubmitting(false)
      setSubmitted(true)
    }
  }

  const mailtoHref = `mailto:${weddingData.contactEmail}?subject=${encodeURIComponent(
    `Wedding RSVP — ${form.name}`,
  )}&body=${encodeURIComponent(
    `Name: ${form.name}\nEmail: ${form.email}\nGuests: ${form.guests}\nAttendance: ${
      form.attendance === 'accept' ? 'Joyfully Accept' : 'Regretfully Decline'
    }\nMessage: ${form.message || '-'}`,
  )}`

  const thingsList = weddingData.thingsToKnow[language]

  return (
    <section id="rsvp" className="rsvp-and-things-section section-spacing">
      <div className="container narrow-container">
        <SectionHeader
          eyebrow={t.rsvp.eyebrow}
          title={t.rsvp.heading}
          subtitle={t.rsvp.lead}
        />

        {submitted ? (
          <motion.div
            className="rsvp-confirmation"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55 }}
            role="status"
          >
            <div className="rsvp-seal">
              <Sparkles size={24} />
            </div>
            <h3>
              {form.attendance === 'accept'
                ? t.rsvp.successAcceptTitle
                : t.rsvp.successDeclineTitle}
            </h3>
            <p>
              {(form.attendance === 'accept'
                ? t.rsvp.successAcceptBody
                : t.rsvp.successDeclineBody
              )
                .replace('{name}', form.name)
                .replace('{guests}', form.guests)}
            </p>
            <LotusDivider />
            <div className="rsvp-confirm-actions">
              <a className="royal-btn" href={mailtoHref}>
                <Mail size={15} />
                <span>{t.rsvp.sendEmailOption}</span>
              </a>
              <button
                type="button"
                className="royal-btn-outline"
                onClick={() => setSubmitted(false)}
              >
                {t.rsvp.editResponse}
              </button>
            </div>
          </motion.div>
        ) : (
          <form className="rsvp-form" onSubmit={handleSubmit} noValidate data-reveal>
            <div className="rsvp-grid">
              <div className="field-group">
                <label htmlFor="rsvp-name">{t.rsvp.nameLabel}</label>
                <input
                  id="rsvp-name"
                  type="text"
                  value={form.name}
                  onChange={(e) => handleChange('name', e.target.value)}
                  placeholder={t.rsvp.namePlaceholder}
                  aria-invalid={Boolean(errors.name)}
                />
                {errors.name && <span className="field-error">{errors.name}</span>}
              </div>

              <div className="field-group">
                <label htmlFor="rsvp-email">{t.rsvp.emailLabel}</label>
                <input
                  id="rsvp-email"
                  type="email"
                  value={form.email}
                  onChange={(e) => handleChange('email', e.target.value)}
                  placeholder={t.rsvp.emailPlaceholder}
                  aria-invalid={Boolean(errors.email)}
                />
                {errors.email && <span className="field-error">{errors.email}</span>}
              </div>
            </div>

            <div className="rsvp-grid">
              <div className="field-group">
                <label htmlFor="rsvp-guests">{t.rsvp.guestsLabel}</label>
                <select
                  id="rsvp-guests"
                  value={form.guests}
                  onChange={(e) => handleChange('guests', e.target.value)}
                >
                  {['1', '2', '3', '4', '5', '6'].map((num) => (
                    <option key={num} value={num}>
                      {num}
                    </option>
                  ))}
                </select>
              </div>

              <div className="field-group">
                <span className="field-label-text">{t.rsvp.attendanceLabel}</span>
                <div className="attendance-choices" role="radiogroup" aria-label={t.rsvp.attendanceLabel}>
                  <button
                    type="button"
                    role="radio"
                    aria-checked={form.attendance === 'accept'}
                    className={`choice-btn ${form.attendance === 'accept' ? 'is-selected' : ''}`}
                    onClick={() => handleChange('attendance', 'accept')}
                  >
                    {form.attendance === 'accept' && <Check size={14} />}
                    <span>{t.rsvp.accept}</span>
                  </button>
                  <button
                    type="button"
                    role="radio"
                    aria-checked={form.attendance === 'decline'}
                    className={`choice-btn ${form.attendance === 'decline' ? 'is-selected' : ''}`}
                    onClick={() => handleChange('attendance', 'decline')}
                  >
                    {form.attendance === 'decline' && <Check size={14} />}
                    <span>{t.rsvp.decline}</span>
                  </button>
                </div>
                {errors.attendance && <span className="field-error">{errors.attendance}</span>}
              </div>
            </div>

            <div className="field-group">
              <label htmlFor="rsvp-message">{t.rsvp.messageLabel}</label>
              <textarea
                id="rsvp-message"
                rows={3}
                value={form.message}
                onChange={(e) => handleChange('message', e.target.value)}
                placeholder={t.rsvp.messagePlaceholder}
              />
            </div>

            <div className="rsvp-submit-row">
              <button type="submit" className="royal-btn sage-confirm-btn" disabled={submitting}>
                <Send size={15} />
                <span>{t.rsvp.submit}</span>
              </button>
            </div>
          </form>
        )}

        {/* "Things to know" Guest Guide (matching 00:21 in reference video) */}
        <div className="things-to-know-block" data-reveal>
          <LotusDivider />
          <h3 className="things-heading">
            {language === 'hi' ? 'अतिथियों के लिए आवश्यक जानकारी' : 'Things to know'}
          </h3>
          <div className="things-grid">
            {thingsList.map((item) => (
              <article key={item.title} className="thing-card">
                <h4>{item.title}</h4>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
