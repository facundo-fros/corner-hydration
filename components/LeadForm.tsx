'use client';

import React, { useState } from 'react';
import Script from 'next/script';
import { CheckCircle, AlertCircle } from 'lucide-react';

export default function LeadForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    city: '',
    country: '',
    freeSamples: true,
    launchDiscounts: true,
    productUpdates: true,
  });


  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);

    if (!formData.name.trim()) {
      setMessage({ type: 'error', text: 'Please enter your full name.' });
      setLoading(false);
      return;
    }

    if (!formData.email.trim()) {
      setMessage({ type: 'error', text: 'Please enter your email address.' });
      setLoading(false);
      return;
    }

    if (!formData.city.trim() || !formData.country.trim()) {
      setMessage({ type: 'error', text: 'Please provide both city and country.' });
      setLoading(false);
      return;
    }

    if (!formData.freeSamples && !formData.launchDiscounts && !formData.productUpdates) {
      setMessage({ type: 'error', text: 'Please select at least one early access interest option.' });
      setLoading(false);
      return;
    }

    try {
      // 1. Verify reCAPTCHA library is loaded
      if (typeof window === 'undefined' || !(window as any).grecaptcha) {
        throw new Error('reCAPTCHA security check is still loading. Please wait a moment and try again.');
      }

      // 2. Generate reCAPTCHA v3 token
      const recaptchaToken = await new Promise<string>((resolve, reject) => {
        (window as any).grecaptcha.ready(() => {
          (window as any).grecaptcha
            .execute(process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY, { action: 'submit_lead' })
            .then((token: string) => resolve(token))
            .catch((err: any) => reject(err));
        });
      });

      if (!recaptchaToken) {
        throw new Error('Failed to generate security token. Please try again.');
      }

      // 3. Submit lead details along with the token to backend
      const response = await fetch('/api/leads', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone || undefined,
          location: {
            city: formData.city,
            country: formData.country,
          },
          interests: {
            freeSamples: formData.freeSamples,
            launchDiscounts: formData.launchDiscounts,
            productUpdates: formData.productUpdates,
          },
          source: 'landing-page',
          recaptchaToken, // Sent securely to the server
        }),
      });

      const contentType = response.headers.get('content-type') || '';
      const data = contentType.includes('application/json')
        ? await response.json()
        : { error: `Server error (${response.status}). Please try again later.` };

      if (response.ok) {
        setMessage({
          type: 'success',
          text: data.message ? `${data.message} (Please check your spam/junk folder if you don't receive the confirmation email within a few minutes!)` : 'You have successfully signed up! Please check your email inbox and spam/junk folder for confirmation.',
        });
        setFormData({
          name: '',
          email: '',
          phone: '',
          city: '',
          country: '',
          freeSamples: true,
          launchDiscounts: true,
          productUpdates: true,
        });
      } else {
        setMessage({
          type: 'error',
          text: data.error || 'Failed to submit form. Please check details and try again.',
        });
      }
    } catch (error: any) {
      console.error('Lead Submission Form Error:', error);
      setMessage({
        type: 'error',
        text: error.message || 'Connection failed. Please check your internet connection and try again.',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div id="lead-form-wrapper">
      {/* Load Google reCAPTCHA v3 script dynamically */}
      {process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY && (
        <Script
          src={`https://www.google.com/recaptcha/api.js?render=${process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY}`}
          strategy="afterInteractive"
        />
      )}

      {message && (
        <div 
          className={`form-message ${
            message.type === 'success' ? 'form-message-success' : 'form-message-error'
          }`}
          id="form-status-banner"
          style={{ animation: 'fadeInUp 0.3s ease-out forwards' }}
        >
          {message.type === 'success' ? <CheckCircle size={20} /> : <AlertCircle size={20} />}
          <span>{message.text}</span>
        </div>
      )}
      
      <form onSubmit={handleSubmit} id="early-access-form">
        <div className="form-group">
          <label className="form-label" htmlFor="name">Full Name *</label>
          <input
            type="text"
            id="name"
            name="name"
            className="form-input"
            placeholder="Enter your name"
            value={formData.name}
            onChange={handleChange}
            required
            disabled={loading}
          />
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="email">Email Address *</label>
          <input
            type="email"
            id="email"
            name="email"
            className="form-input"
            placeholder="name@example.com"
            value={formData.email}
            onChange={handleChange}
            required
            disabled={loading}
          />
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="phone">Phone Number (Optional)</label>
          <input
            type="tel"
            id="phone"
            name="phone"
            className="form-input"
            placeholder="+44 7700 900000"
            value={formData.phone}
            onChange={handleChange}
            disabled={loading}
          />
        </div>

        <div className="form-group-row">
          <div className="form-group">
            <label className="form-label" htmlFor="city">City *</label>
            <input
              type="text"
              id="city"
              name="city"
              className="form-input"
              placeholder="e.g. London"
              value={formData.city}
              onChange={handleChange}
              required
              disabled={loading}
            />
          </div>
          <div className="form-group">
            <label className="form-label" htmlFor="country">Country *</label>
            <input
              type="text"
              id="country"
              name="country"
              className="form-input"
              placeholder="e.g. UK"
              value={formData.country}
              onChange={handleChange}
              required
              disabled={loading}
            />
          </div>
        </div>

        <div className="checkbox-group-label">I AGREE TO RECEIVE:</div>

        <label className="checkbox-item" htmlFor="freeSamples">
          <input
            type="checkbox"
            id="freeSamples"
            name="freeSamples"
            className="checkbox-input"
            checked={formData.freeSamples}
            onChange={handleChange}
            disabled={loading}
          />
          <span className="checkbox-label">
            Sample opportunities & trial offers
          </span>
        </label>

        <label className="checkbox-item" htmlFor="launchDiscounts">
          <input
            type="checkbox"
            id="launchDiscounts"
            name="launchDiscounts"
            className="checkbox-input"
            checked={formData.launchDiscounts}
            onChange={handleChange}
            disabled={loading}
          />
          <span className="checkbox-label">
            Exclusive launch discounts & early shop access
          </span>
        </label>

        <label className="checkbox-item" htmlFor="productUpdates">
          <input
            type="checkbox"
            id="productUpdates"
            name="productUpdates"
            className="checkbox-input"
            checked={formData.productUpdates}
            onChange={handleChange}
            disabled={loading}
          />
          <span className="checkbox-label">
            Weekly newsletter, product news & updates
          </span>
        </label>



        <button
          type="submit"
          className="btn btn-primary form-submit-btn"
          id="submit-lead-btn"
          disabled={loading}
        >
          {loading ? <span className="spinner" id="form-spinner"></span> : 'Claim Early Access & Samples'}
        </button>

        <p className="form-legal-notice">
          By submitting this form, you agree to our{' '}
          <a href="/legal/privacy" target="_blank" rel="noopener noreferrer">Privacy Policy</a> and{' '}
          <a href="/legal/terms" target="_blank" rel="noopener noreferrer">Terms of Service</a>. 
          You can unsubscribe at any time using the link in our emails.
        </p>
      </form>
    </div>

  );
}
