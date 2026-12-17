import { useState } from 'react';
import { Mail, Phone, Linkedin, Github, Send, CheckCircle, AlertCircle } from 'lucide-react';
import { profile } from '../data/portfolioData';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: '', message: '' });
  const [submitting, setSubmitting] = useState(false);

  const validate = () => {
    const nextErrors = {};
    if (formData.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (formData.message.trim().length < 10) {
      nextErrors.message = 'Message should be at least 10 characters long.';
    }
    return nextErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus({
        type: 'error',
        message: 'Please fix the highlighted fields before sending.',
      });
      return;
    }

    setSubmitting(true);
    setStatus({ type: '', message: '' });

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: '2015c1b0-e553-4e67-915f-06da0ea5ddc2',
          name: formData.name.trim(),
          email: formData.email.trim(),
          subject: formData.subject.trim() || `Portfolio Inquiry from ${formData.name.trim()}`,
          message: formData.message.trim(),
          from_name: 'Yash Thubokar Portfolio',
        }),
      });

      const result = await response.json();

      if (response.ok && result.success) {
        setStatus({
          type: 'success',
          message: `Thanks, ${formData.name.trim()}! Your message has been sent successfully.`,
        });
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        setStatus({
          type: 'error',
          message: result.message || 'Failed to send message. Please try again.',
        });
      }
    } catch {
      setStatus({
        type: 'error',
        message: 'Network error while sending your message. Please try again later.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">
            <Mail size={14} /> Contact
          </span>
          <h2 className="section-title">Let&apos;s build something impactful</h2>
          <p className="section-subtitle">
            Looking for a motivated Java Backend Developer for 2026 roles or internships? Reach out anytime.
          </p>
        </div>

        <div className="contact-grid">
          <div className="contact-info">
            <a href={`mailto:${profile.email}`} className="card contact-card">
              <Mail size={20} className="icon-accent" />
              <div>
                <span className="contact-label">Email</span>
                <strong className="contact-val">{profile.email}</strong>
              </div>
            </a>

            <a href={`tel:${profile.phone.replace(/\s+/g, '')}`} className="card contact-card">
              <Phone size={20} className="icon-accent" />
              <div>
                <span className="contact-label">Phone</span>
                <strong className="contact-val">{profile.phone}</strong>
              </div>
            </a>

            <a
              href={profile.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="card contact-card"
            >
              <Linkedin size={20} className="icon-accent" />
              <div>
                <span className="contact-label">LinkedIn</span>
                <strong className="contact-val">linkedin.com/in/yash037</strong>
              </div>
            </a>

            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="card contact-card"
            >
              <Github size={20} className="icon-accent" />
              <div>
                <span className="contact-label">GitHub</span>
                <strong className="contact-val">github.com/{profile.githubUsername}</strong>
              </div>
            </a>
          </div>

          <form className="card contact-form" onSubmit={handleSubmit} noValidate>
            <div className="form-row">
              <div className="form-field">
                <label htmlFor="contact-name">Name</label>
                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  aria-invalid={Boolean(errors.name)}
                />
                {errors.name && <span className="field-error">{errors.name}</span>}
              </div>

              <div className="form-field">
                <label htmlFor="contact-email">Email</label>
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@company.com"
                  aria-invalid={Boolean(errors.email)}
                />
                {errors.email && <span className="field-error">{errors.email}</span>}
              </div>
            </div>

            <div className="form-field">
              <label htmlFor="contact-subject">Subject (Optional)</label>
              <input
                id="contact-subject"
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                placeholder="Backend Role / Internship / Collaboration"
              />
            </div>

            <div className="form-field">
              <label htmlFor="contact-message">Message</label>
              <textarea
                id="contact-message"
                name="message"
                rows="4"
                value={formData.message}
                onChange={handleChange}
                placeholder="Tell me about the opportunity or project..."
                aria-invalid={Boolean(errors.message)}
              />
              {errors.message && <span className="field-error">{errors.message}</span>}
            </div>

            <button type="submit" className="btn btn-primary" disabled={submitting}>
              <Send size={17} />
              {submitting ? 'Sending...' : 'Send Message'}
            </button>

            {status.message && (
              <div className={`form-banner ${status.type}`} role="status" aria-live="polite">
                {status.type === 'success' ? (
                  <CheckCircle size={18} />
                ) : (
                  <AlertCircle size={18} />
                )}
                <span>{status.message}</span>
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
