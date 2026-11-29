'use client';

import React, { useState } from 'react';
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

    await new Promise((resolve) => setTimeout(resolve, 400));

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
    setMessage({
      type: 'success',
      text: 'Concept Preview — Message simulated. Direct form routing is disabled in this demo.',
    });
    setLoading(false);
  };

  return (
    <div id="lead-form-wrapper">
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
