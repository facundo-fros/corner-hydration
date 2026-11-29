import React from 'react';
import { getLandingContent } from '@/lib/firestore/content';
import V2LandingStage from './v2/V2LandingStage';

export const dynamic = 'force-dynamic';

export default async function Home() {
  const content = await getLandingContent();

  return <V2LandingStage content={content} />;
}

