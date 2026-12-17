import { useState, useRef } from 'react';
import { FiArrowUpRight, FiCopy, FiCheck } from 'react-icons/fi';
import emailjs from 'emailjs-com';
import { personalInfo, profiles } from '../data/data';

const fields = [
  ['name', 'Your name', 'text'],
  ['email', 'Email', 'email'],
  ['subject', 'Subject', 'text'],
  ['message', 'Message', 'textarea']
];

function ContactDetails() {
  const [feedback, setFeedback] = useState('');
  const { phone, email } = personalInfo;

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setFeedback('Copied');
    } catch {
      setFeedback('Select the address above to copy it manually.');
    }
    setTimeout(() => setFeedback(''), 3500);
  }

  return (
    <div className="contact-copy">
      <h2>Let’s <em>talk.</em></h2>
      <p>I’m looking for software engineering internships and graduate roles, especially in Java backend and full-stack development.</p>
      <div className="email-line">
        <a href={'mailto:' + email}>{email}</a>
        <button type="button" className="icon" onClick={copyEmail} aria-label="Copy email address">
          {feedback === 'Copied' ? <FiCheck /> : <FiCopy />}
        </button>
      </div>
      <p role="status">{feedback}</p>
      <a href={'tel:' + phone.replaceAll(' ', '')}>{phone}</a>
      <div className="actions">
        {profiles.slice(0, 2).map(({ name, url }) =>
          <a key={name} className="text-link" href={url} target="_blank" rel="noreferrer">
            {name} <FiArrowUpRight />
          </a>
        )}
      </div>
    </div>
  );
}

export default function Contact() {
  const formRef = useRef();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState(null);

  const validate = () => {
    const errs = {};
    if (!formData.name.trim()) errs.name = 'Name is required.';
    if (!formData.email.trim()) {
      errs.email = 'Email is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errs.email = 'Valid email address required.';
    }
    if (!formData.subject.trim()) errs.subject = 'Subject is required.';
    if (!formData.message.trim()) {
      errs.message = 'Message is required.';
    } else if (formData.message.trim().length < 10) {
      errs.message = 'Message must be at least 10 characters.';
    }
    return errs;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setStatus(null);
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setStatus(null);
      setErrors(validationErrors);
      const invalid = formRef.current.elements.namedItem(Object.keys(validationErrors)[0]);
      invalid.focus({ preventScroll: true });
      invalid.scrollIntoView({ block: 'center' });
      return;
    }

    setIsSubmitting(true);
    setStatus(null);

    const serviceID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    try {
      if (serviceID && templateID && publicKey) {
        await emailjs.sendForm(serviceID, templateID, formRef.current, publicKey);
      } else {
        // Keep the existing FormSubmit fallback for deployments without EmailJS.
        const res = await fetch(`https://formsubmit.co/ajax/${personalInfo.email}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            name: formData.name,
            email: formData.email,
            subject: formData.subject,
            message: formData.message,
            _subject: `Portfolio: ${formData.subject}`,
            _replyto: formData.email,
            _template: 'table',
            _captcha: 'false'
          })
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok || String(data.success) !== 'true') {
          throw new Error(data.message || `HTTP ${res.status}`);
        }
      }
      setStatus({ type: 'success', text: "Thanks for reaching out. Your message was sent." });
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch {
      setStatus({ type: 'error', text: `Sorry, the message couldn't be sent. Please email me directly at ${personalInfo.email}.` });
    } finally {
      setIsSubmitting(false);
    }
  };
  return (
    <section id="contact">
      <div className="wrap contact-layout">
        <ContactDetails />
        <form onSubmit={handleSubmit} ref={formRef} noValidate>
          {fields.map(([name, label, type]) => {
            const Field = type === 'textarea' ? 'textarea' : 'input';
            return (
              <div key={name} className={'field field-' + name}>
                <label htmlFor={'contact-' + name}>{label}</label>
                <Field id={'contact-' + name} name={name} required
                  type={Field === 'input' ? type : undefined}
                  rows={Field === 'textarea' ? 4 : undefined}
                  autoComplete={['name', 'email'].includes(name) ? name : undefined}
                  onChange={handleChange} value={formData[name]} disabled={isSubmitting}
                  aria-invalid={!!errors[name]} aria-describedby={errors[name] ? name + '-error' : undefined} />
                {errors[name] && <span id={name + '-error'} className="error" role="alert">{errors[name]}</span>}
              </div>
            );
          })}
          {status && <p className={status.type} role={status.type === 'error' ? 'alert' : 'status'}>{status.text}</p>}
          <button className="button" type="submit" disabled={isSubmitting}>
            {isSubmitting ? 'Sending…' : 'Send message'} <FiArrowUpRight />
          </button>
        </form>
      </div>
    </section>
  );
}
