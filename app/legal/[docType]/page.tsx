import React from 'react';
import { getLegalDoc } from '@/lib/firestore/legal';
import { ArrowLeft } from 'lucide-react';

interface PageProps {
  params: Promise<{ docType: 'privacy' | 'terms' | 'cookies' }>;
}

export async function generateMetadata({ params }: PageProps) {
  const { docType } = await params;
  const doc = await getLegalDoc(docType);
  return {
    title: `${doc.title} | CORNER Hydration`,
    description: `Official ${doc.title.toLowerCase()} document for CORNER functional hydration and energy mixes.`,
  };
}

export default async function LegalPage({ params }: PageProps) {
  const { docType } = await params;
  
  if (docType !== 'privacy' && docType !== 'terms' && docType !== 'cookies') {
    return (
      <div className="locked-landing-wrapper" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh' }}>
        <div className="overlay-card" style={{ maxWidth: '600px', textAlign: 'center' }}>
          <h1 className="overlay-title">404 - Document Not Found</h1>
          <a href="/" className="btn btn-primary" style={{ marginTop: '20px', display: 'inline-block', textDecoration: 'none' }}>Return Home</a>
        </div>
      </div>
    );
  }

  const doc = await getLegalDoc(docType);

  return (
    <div className="locked-landing-wrapper" style={{ display: 'block', minHeight: '100vh', padding: '60px 20px', overflowY: 'auto' }}>
      <div className="moodboard-overlay" style={{ opacity: 0.9 }}></div>
      
      <div className="overlay-card" style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'left', background: 'rgba(10, 10, 10, 0.85)', backdropFilter: 'blur(20px)', border: '1px solid rgba(255, 255, 255, 0.08)' }}>
        <header style={{ borderBottom: '1px solid rgba(255, 255, 255, 0.08)', paddingBottom: '20px', marginBottom: '30px' }}>
          <a 
            href="/" 
            style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', color: '#00e5cc', textDecoration: 'none', fontSize: '14px', marginBottom: '20px', fontWeight: 600 }}
          >
            <ArrowLeft size={16} /> Back to Sign Up
          </a>
          
          <div className="overlay-brand" style={{ marginBottom: '10px' }}>
            CORNER<span className="logo-dot"></span>
          </div>
          <h1 className="overlay-title" style={{ fontSize: '2rem', margin: '10px 0 5px 0' }}>{doc.title}</h1>
          <p style={{ color: '#666', fontSize: '13px', margin: 0 }}>Last Updated: {doc.lastUpdated}</p>
        </header>

        <article 
          className="legal-content"
          style={{ color: '#aaa', fontSize: '15px', lineHeight: '1.8' }}
          dangerouslySetInnerHTML={{ __html: doc.content }}
        />

        <footer style={{ marginTop: '40px', borderTop: '1px solid rgba(255, 255, 255, 0.08)', paddingTop: '20px', display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}>
          <span style={{ color: '#444' }}>&copy; {new Date().getFullYear()} Corner Hydration</span>
          <div>
            <a href="/legal/privacy" style={{ color: '#00e5cc', textDecoration: 'none', marginRight: '15px' }}>Privacy Policy</a>
            <a href="/legal/terms" style={{ color: '#00e5cc', textDecoration: 'none', marginRight: '15px' }}>Terms &amp; Conditions</a>
            <a href="/legal/cookies" style={{ color: '#00e5cc', textDecoration: 'none' }}>Cookie Policy</a>
          </div>
        </footer>
      </div>
    </div>
  );
}
