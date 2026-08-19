import { useState } from 'react'
import './ContactForm.css'

const INITIAL_STATE = { name: '', email: '', phone: '', message: '' }

// Submits to Netlify Forms (see public/__forms.html for the build-time
// skeleton that registers this form). Swap the fetch target/handler here
// later if you move to a custom backend or serverless function instead.
export default function ContactForm() {
  const [formData, setFormData] = useState(INITIAL_STATE)
  const [status, setStatus] = useState('idle') // idle | submitting | success | error
  const [errors, setErrors] = useState({})

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const validate = () => {
    const nextErrors = {}
    if (!formData.name.trim()) nextErrors.name = 'Please tell us your name.'
    if (!/^\S+@\S+\.\S+$/.test(formData.email)) nextErrors.email = 'Enter a valid email address.'
    if (!formData.message.trim()) nextErrors.message = 'Let us know a bit about your project.'
    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (!validate()) return

    setStatus('submitting')

    try {
      const body = new URLSearchParams({ 'form-name': 'contact', ...formData }).toString()
      const response = await fetch('/__forms.html', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body,
      })

      if (!response.ok) throw new Error('Submission failed')

      setStatus('success')
      setFormData(INITIAL_STATE)
    } catch (error) {
      setStatus('error')
    }
  }

  if (status === 'success') {
    return (
      <div className="contact-form contact-form__success" role="status">
        <h3>Message received.</h3>
        <p>
          Thank you for reaching out — someone from our team will get back to you within one
          business day.
        </p>
        <button type="button" className="btn btn-outline" onClick={() => setStatus('idle')}>
          Send another message
        </button>
      </div>
    )
  }

  return (
    <form
      name="contact"
      className="contact-form"
      onSubmit={handleSubmit}
      noValidate
    >
      {/* Required by Netlify Forms for AJAX submissions */}
      <input type="hidden" name="form-name" value="contact" />
      {/* Honeypot field to deter simple spam bots; kept hidden from real users */}
      <p className="contact-form__honeypot">
        <label>
          Don&rsquo;t fill this out: <input name="bot-field" onChange={handleChange} />
        </label>
      </p>

      <div className="contact-form__row">
        <div className="contact-form__field">
          <label htmlFor="name">Full name</label>
          <input
            id="name"
            name="name"
            type="text"
            value={formData.name}
            onChange={handleChange}
            placeholder="Priya Adebayo"
            aria-invalid={Boolean(errors.name)}
          />
          {errors.name && <span className="contact-form__error">{errors.name}</span>}
        </div>

        <div className="contact-form__field">
          <label htmlFor="phone">Phone (optional)</label>
          <input
            id="phone"
            name="phone"
            type="tel"
            value={formData.phone}
            onChange={handleChange}
            placeholder="(828) 555-0142"
          />
        </div>
      </div>

      <div className="contact-form__field">
        <label htmlFor="email">Email</label>
        <input
          id="email"
          name="email"
          type="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="priya@example.com"
          aria-invalid={Boolean(errors.email)}
        />
        {errors.email && <span className="contact-form__error">{errors.email}</span>}
      </div>

      <div className="contact-form__field">
        <label htmlFor="message">Tell us about your project</label>
        <textarea
          id="message"
          name="message"
          rows={5}
          value={formData.message}
          onChange={handleChange}
          placeholder="Room dimensions, wood preferences, timeline, budget range..."
          aria-invalid={Boolean(errors.message)}
        />
        {errors.message && <span className="contact-form__error">{errors.message}</span>}
      </div>

      {status === 'error' && (
        <p className="contact-form__error contact-form__error--banner">
          Something went wrong sending your message. Please try again or email us directly.
        </p>
      )}

      <button type="submit" className="btn btn-primary" disabled={status === 'submitting'}>
        {status === 'submitting' ? 'Sending…' : 'Send Message'}
      </button>
    </form>
  )
}
