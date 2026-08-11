import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { getLegalDoc, LegalDocType } from '@/lib/firestore/legal';
import { ArrowLeft, ShieldCheck } from 'lucide-react';

interface PageProps {
  params: Promise<{ docType: string }>;
}

export async function generateMetadata({ params }: PageProps) {
  const { docType } = await params;
  const validDocType: LegalDocType = ['privacy', 'terms', 'refunds', 'shipping', 'cookies'].includes(docType)
    ? (docType as LegalDocType)
    : 'terms';
  const doc = await getLegalDoc(validDocType);
  return {
    title: `${doc.title} | CORNER™ Hydration`,
    description: `Official ${doc.title} for CORNER™ high-performance combat athlete hydration.`,
  };
}

export default async function LegalPage({ params }: PageProps) {
  const { docType } = await params;

  const isValid = ['privacy', 'terms', 'refunds', 'shipping', 'cookies'].includes(docType);
  const validDocType: LegalDocType = isValid ? (docType as LegalDocType) : 'terms';
  const doc = await getLegalDoc(validDocType);

  return (
    <main className="min-h-screen bg-[#0B0B0B] text-[#D6D6D6] font-sans selection:bg-[#00AEEF] selection:text-[#0B0B0B] flex flex-col justify-between">
      {/* Top Header */}
      <header className="w-full px-6 md:px-16 py-6 border-b border-[#2A2A2A] bg-[#111111]/80 backdrop-blur-md flex items-center justify-between sticky top-0 z-30">
        <Link href="/v2" className="flex items-center gap-2 group">
          <Image
            src="/logo-corner-transparent.png"
            alt="CORNER™ Hydration Logo"
            width={320}
            height={96}
            className="h-16 w-auto object-contain"
            priority
          />
        </Link>

        <Link
          href="/v2"
          className="px-4 py-2 bg-[#141414] hover:bg-[#222222] border border-[#2A2A2A] hover:border-[#00AEEF] text-[#00AEEF] text-xs font-mono font-bold uppercase tracking-widest transition-all flex items-center gap-2"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>RETURN TO STAGE</span>
        </Link>
      </header>

      {/* Content Container */}
      <div className="max-w-4xl w-full mx-auto px-6 py-12 flex-1">
        <div className="p-6 md:p-10 bg-[#121212] border border-[#2A2A2A] rounded-none shadow-2xl space-y-8">
          
          {/* Header Metadata */}
          <div className="border-b border-[#2A2A2A] pb-6 space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 border border-[#2A2A2A] text-xs font-mono uppercase tracking-widest text-[#00AEEF] bg-[#141414]">
              <ShieldCheck className="w-4 h-4 text-[#00AEEF]" />
              <span>COMPLIANCE &amp; LEGAL TRANSPARENCY</span>
            </div>

            <h1 className="text-3xl md:text-5xl font-black text-white font-heading uppercase tracking-tight">
              {doc.title}
            </h1>

            <p className="text-xs font-mono text-[#8A8A8A]">
              LAST REVISED: <span className="text-[#00AEEF] font-bold">{doc.lastUpdated}</span>
            </p>
          </div>

          {/* Legal Article Body */}
          <article
            className="prose prose-invert max-w-none prose-headings:font-heading prose-headings:uppercase prose-headings:text-white prose-h3:text-lg prose-h3:border-b prose-h3:border-[#2A2A2A] prose-h3:pb-2 prose-p:text-sm prose-p:leading-relaxed prose-p:text-[#D6D6D6] prose-li:text-sm prose-li:text-[#D6D6D6]"
            dangerouslySetInnerHTML={{ __html: doc.content }}
          />

          {/* Nav Links Footer inside Card */}
          <div className="pt-8 border-t border-[#2A2A2A] flex flex-wrap items-center justify-between gap-4 text-xs font-mono text-[#8A8A8A]">
            <span>&copy; {new Date().getFullYear()} CORNER™ HYDRATION. ALL RIGHTS RESERVED.</span>
            <div className="flex items-center space-x-4">
              <Link href="/legal/terms" className="hover:text-[#00AEEF] transition-colors">TERMS</Link>
              <span className="text-[#333]">//</span>
              <Link href="/legal/privacy" className="hover:text-[#00AEEF] transition-colors">PRIVACY</Link>
              <span className="text-[#333]">//</span>
              <Link href="/legal/refunds" className="hover:text-[#00AEEF] transition-colors">REFUNDS</Link>
              <span className="text-[#333]">//</span>
              <Link href="/legal/shipping" className="hover:text-[#00AEEF] transition-colors">SHIPPING</Link>
            </div>
          </div>

        </div>
      </div>

      {/* Global Footer */}
      <footer className="w-full px-6 md:px-16 py-6 border-t border-[#2A2A2A] bg-[#0B0B0B] text-center text-xs font-mono text-[#8A8A8A]">
        <span>INFORMED SPORT CERTIFIED // WADA COMPLIANT HYDRATION</span>
      </footer>
    </main>
  );
}
