import React from 'react';
import { getFormulaContent } from '@/lib/firestore/content';
import FormulaPageStage from './FormulaPageStage';

export const dynamic = 'force-dynamic';

export default async function FormulaPage() {
  const content = await getFormulaContent();

  return <FormulaPageStage content={content} />;
}
