'use client';

import React, { useEffect, useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { MailCheck, AlertOctagon, Loader2 } from 'lucide-react';

function UnsubscribeContent() {
  const searchParams = useSearchParams();
  const email = searchParams.get('email');
  const [status, setStatus] = useState<'loading' | 'success' | 'error'>('loading');
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (!email) {
      setStatus('error');
      setMessage('Invalid link. Missing email address details.');
      return;
    }

    async function executeUnsubscribe() {
      try {
        const res = await fetch(`/api/unsubscribe?email=${encodeURIComponent(email as string)}`);
        const data = await res.json();

        if (res.ok) {
          setStatus('success');
          setMessage(data.message || 'You have successfully unsubscribed from CORNER.');
        } else {
          setStatus('error');
          setMessage(data.error || 'Failed to unsubscribe. Please verify your address or link details.');
        }
      } catch (err) {
        setStatus('error');
        setMessage('Network error. Please check your internet connection.');
      }
    }

    executeUnsubscribe();
  }, [email]);

  return (
    <div className="overlay-card" style={{ maxWidth: '480px', width: '100%', textAlign: 'center', margin: '40px auto' }}>
      <header className="overlay-header" style={{ marginBottom: '1.5rem' }}>
        <div className="overlay-brand" style={{ display: 'inline-flex', justifyContent: 'center' }}>
          CORNER<span className="logo-dot"></span>
        </div>
        <h1 className="overlay-title" style={{ fontSize: '1.5rem', marginTop: '1rem' }}>Subscription Preferences</h1>
      </header>

      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem', padding: '1rem 0' }}>
        {status === 'loading' && (
          <>
            <Loader2 className="spinner" size={40} style={{ color: '#00e5cc' }} />
            <p style={{ color: '#aaa' }}>Processing your unsubscribe request...</p>
          </>
        )}

        {status === 'success' && (
          <>
            <MailCheck size={48} style={{ color: '#00e5cc' }} />
            <p style={{ color: '#fff', fontWeight: 600 }}>{message}</p>
            <p style={{ color: '#666', fontSize: '0.875rem' }}>We have removed your details. You won\'t receive further updates.</p>
          </>
        )}

        {status === 'error' && (
          <>
            <AlertOctagon size={48} style={{ color: '#ff4b4b' }} />
            <p style={{ color: '#fff', fontWeight: 600 }}>{message}</p>
            <p style={{ color: '#666', fontSize: '0.875rem' }}>If the problem persists, contact support at info@cornerhydration.com</p>
          </>
        )}
      </div>

      <div style={{ marginTop: '2rem' }}>
        <a 
          href="/" 
          className="btn btn-primary" 
          style={{ textDecoration: 'none', padding: '10px 24px', display: 'inline-block' }}
        >
          Return to Site
        </a>
      </div>
    </div>
  );
}

export default function UnsubscribePage() {
  return (
    <div className="locked-landing-wrapper" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', padding: '20px' }}>
      <div className="moodboard-overlay" style={{ opacity: 0.85 }}></div>
      <Suspense fallback={
        <div className="overlay-card" style={{ maxWidth: '480px', width: '100%', textAlign: 'center' }}>
          <Loader2 className="spinner" size={40} style={{ color: '#00e5cc', margin: '0 auto' }} />
        </div>
      }>
        <UnsubscribeContent />
      </Suspense>
    </div>
  );
}
