import React, { useState, useRef } from 'react';
import emailjs from 'emailjs-com';
import { personalInfo } from '../data/data';

const Contact = () => {
    const formRef = useRef();
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: ''
    });

    const [errors, setErrors] = useState({});
    const [isSubmitting, setIsSubmitting] = useState(false);
    // status: null | { type: 'success' | 'info' | 'error', text: string }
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
        setFormData(prev => ({ ...prev, [name]: value }));
        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: '' }));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const validationErrors = validate();
        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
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
                // No EmailJS keys: send straight to the inbox via FormSubmit (no signup needed)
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
            setStatus({ type: 'success', text: "Message sent. Thank you for reaching out, I'll reply soon!" });
            setFormData({ name: '', email: '', subject: '', message: '' });
        } catch (error) {
            console.error('Email send error:', error);
            setStatus({ type: 'error', text: `Sorry, the message couldn't be sent. Please email me directly at ${personalInfo.email}.` });
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <section
            id="contact"
            className="py-20 bg-[#291C0E] dark:bg-[#080605] text-[#F7F3ED] dark:text-[#F7EDE2] border-t border-[#4F3028] dark:border-[#3A2A20] transition-colors duration-300"
        >
            <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
                
                {/* Section Header */}
                <div data-reveal className="max-w-2xl mb-12">
                    <p className="section-subtitle !text-[#D8CEC2] dark:!text-[#C8BBB0] mb-1">
                        Get In Touch
                    </p>
                    <h2 className="section-title !text-[#F7F3ED] dark:!text-[#F7EDE2]">
                        Let's <span className="text-ember [--accent:#E0B399] [--accent-2:#F7DCC6] dark:[--accent:#FF7A45] dark:[--accent-2:#FFB86B]">Connect</span>
                    </h2>
                    <p className="mt-2 text-base text-[#D8CEC2] dark:text-[#C8BBB0]">
                        I'm always open to discussing software development, internship opportunities, projects, and new opportunities.
                    </p>
                </div>

                <div data-reveal className="grid grid-cols-1 lg:grid-cols-12 gap-10">
                    
                    {/* Left: Contact Info */}
                    <div className="lg:col-span-5 space-y-6">
                        <div className="bg-[#1F150B] dark:bg-[#0C0907] border border-[#4F3028] dark:border-[#3A2A20] rounded-xl p-6 sm:p-8 space-y-6 shadow-subtle">
                            <h3 className="text-lg font-bold text-[#F7F3ED] dark:text-[#F7EDE2]">
                                Contact Details
                            </h3>

                            <div className="space-y-5 text-sm text-[#D8CEC2] dark:text-[#C8BBB0]">
                                <div>
                                    <p className="text-xs font-semibold uppercase tracking-wider text-[#D8CEC2] dark:text-[#9C8B7F] mb-0.5">
                                        Email
                                    </p>
                                    <a href={`mailto:${personalInfo.email}`} className="text-[#F7F3ED] dark:text-[#F7EDE2] font-medium hover:text-[#D8CEC2] dark:hover:text-[#FFB86B] transition-colors">
                                        {personalInfo.email}
                                    </a>
                                </div>

                                <div>
                                    <p className="text-xs font-semibold uppercase tracking-wider text-[#D8CEC2] dark:text-[#9C8B7F] mb-0.5">
                                        Phone
                                    </p>
                                    <a href={`tel:+91${personalInfo.phone.replace(/\D/g, '').slice(-10)}`} className="text-[#F7F3ED] dark:text-[#F7EDE2] font-medium hover:text-[#D8CEC2] dark:hover:text-[#F59E6B] transition-colors">
                                        +91 {personalInfo.phone}
                                    </a>
                                </div>

                                <div>
                                    <p className="text-xs font-semibold uppercase tracking-wider text-[#D8CEC2] dark:text-[#9C8B7F] mb-0.5">
                                        Location
                                    </p>
                                    <p className="text-[#F7F3ED] dark:text-[#F7EDE2] font-medium">
                                        {personalInfo.location}
                                    </p>
                                </div>

                                <div className="pt-2 flex flex-wrap items-center gap-4 text-xs font-semibold">
                                    {personalInfo.profiles?.linkedin?.url && (
                                        <a href={personalInfo.profiles.linkedin.url} target="_blank" rel="noopener noreferrer" className="text-[#F7F3ED] dark:text-[#FFB86B] hover:text-[#D8CEC2] dark:hover:text-[#F59E6B] transition-colors">
                                            LinkedIn Profile →
                                        </a>
                                    )}
                                    {personalInfo.profiles?.github?.url && (
                                        <a href={personalInfo.profiles.github.url} target="_blank" rel="noopener noreferrer" className="text-[#F7F3ED] dark:text-[#FFB86B] hover:text-[#D8CEC2] dark:hover:text-[#F59E6B] transition-colors">
                                            GitHub Repositories →
                                        </a>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right: Contact Form */}
                    <div className="lg:col-span-7">
                        <div className="bg-[#1F150B] dark:bg-[#0C0907] border border-[#4F3028] dark:border-[#3A2A20] rounded-xl p-6 sm:p-8 shadow-subtle">
                            <h3 className="text-lg font-bold text-[#F7F3ED] dark:text-[#F7EDE2] mb-6">
                                Send a Message
                            </h3>

                            {status && (
                                <div
                                    role={status.type === 'error' ? 'alert' : 'status'}
                                    className={`mb-6 p-4 rounded-lg border text-sm font-medium ${
                                        status.type === 'error'
                                            ? 'bg-[#F4A78F]/10 border-[#F4A78F] text-[#F4A78F]'
                                            : 'bg-[#6E473B]/25 dark:bg-[#FF7A45]/25 border-[#A66B57] text-[#F7F3ED] dark:text-[#F7EDE2]'
                                    }`}
                                >
                                    {status.text}
                                </div>
                            )}

                            <form ref={formRef} onSubmit={handleSubmit} noValidate className="space-y-4">
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <div>
                                        <label htmlFor="name" className="block text-xs font-semibold text-[#F7F3ED] dark:text-[#F7EDE2] uppercase mb-1">
                                            Name *
                                        </label>
                                        <input
                                            type="text"
                                            id="name"
                                            name="name"
                                            value={formData.name}
                                            aria-invalid={!!errors.name}
                                            onChange={handleChange}
                                            placeholder="Your Name"
                                            className="w-full px-3.5 py-2.5 rounded-lg bg-[#291C0E] dark:bg-[#080605] border border-[#4F3028] dark:border-[#3A2A20] text-sm text-[#F7F3ED] dark:text-[#F7EDE2] placeholder-[#998075] dark:placeholder-[#9C8B7F] aria-[invalid=true]:border-[#F4A78F] focus:outline-none focus:border-[#D8CEC2] dark:focus:border-[#F59E6B] transition-colors"
                                        />
                                        {errors.name && <p className="mt-1 text-xs text-[#F4A78F] font-semibold" role="alert">{errors.name}</p>}
                                    </div>

                                    <div>
                                        <label htmlFor="email" className="block text-xs font-semibold text-[#F7F3ED] dark:text-[#F7EDE2] uppercase mb-1">
                                            Email *
                                        </label>
                                        <input
                                            type="email"
                                            id="email"
                                            name="email"
                                            value={formData.email}
                                            aria-invalid={!!errors.email}
                                            onChange={handleChange}
                                            placeholder="your.email@example.com"
                                            className="w-full px-3.5 py-2.5 rounded-lg bg-[#291C0E] dark:bg-[#080605] border border-[#4F3028] dark:border-[#3A2A20] text-sm text-[#F7F3ED] dark:text-[#F7EDE2] placeholder-[#998075] dark:placeholder-[#9C8B7F] aria-[invalid=true]:border-[#F4A78F] focus:outline-none focus:border-[#D8CEC2] dark:focus:border-[#F59E6B] transition-colors"
                                        />
                                        {errors.email && <p className="mt-1 text-xs text-[#F4A78F] font-semibold" role="alert">{errors.email}</p>}
                                    </div>
                                </div>

                                <div>
                                    <label htmlFor="subject" className="block text-xs font-semibold text-[#F7F3ED] dark:text-[#F7EDE2] uppercase mb-1">
                                        Subject *
                                    </label>
                                    <input
                                        type="text"
                                        id="subject"
                                        name="subject"
                                        value={formData.subject}
                                        aria-invalid={!!errors.subject}
                                        onChange={handleChange}
                                        placeholder="Software Development Opportunity / Inquiry"
                                        className="w-full px-3.5 py-2.5 rounded-lg bg-[#291C0E] dark:bg-[#080605] border border-[#4F3028] dark:border-[#3A2A20] text-sm text-[#F7F3ED] dark:text-[#F7EDE2] placeholder-[#998075] dark:placeholder-[#9C8B7F] aria-[invalid=true]:border-[#F4A78F] focus:outline-none focus:border-[#D8CEC2] dark:focus:border-[#F59E6B] transition-colors"
                                    />
                                    {errors.subject && <p className="mt-1 text-xs text-[#F4A78F] font-semibold" role="alert">{errors.subject}</p>}
                                </div>

                                <div>
                                    <label htmlFor="message" className="block text-xs font-semibold text-[#F7F3ED] dark:text-[#F7EDE2] uppercase mb-1">
                                        Message *
                                    </label>
                                    <textarea
                                        id="message"
                                        name="message"
                                        rows={4}
                                        value={formData.message}
                                        aria-invalid={!!errors.message}
                                        onChange={handleChange}
                                        placeholder="Write your message here..."
                                        className="w-full px-3.5 py-2.5 rounded-lg bg-[#291C0E] dark:bg-[#080605] border border-[#4F3028] dark:border-[#3A2A20] text-sm text-[#F7F3ED] dark:text-[#F7EDE2] placeholder-[#998075] dark:placeholder-[#9C8B7F] aria-[invalid=true]:border-[#F4A78F] focus:outline-none focus:border-[#D8CEC2] dark:focus:border-[#F59E6B] transition-colors resize-none"
                                    />
                                    {errors.message && <p className="mt-1 text-xs text-[#F4A78F] font-semibold" role="alert">{errors.message}</p>}
                                </div>

                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="btn-primary w-full"
                                >
                                    {isSubmitting ? 'Sending...' : 'Send Message'}
                                </button>
                            </form>
                        </div>
                    </div>

                </div>

            </div>
        </section>
    );
};

export default Contact;
