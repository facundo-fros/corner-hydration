import { NextRequest, NextResponse } from 'next/server';
import { getAdminDb } from '@/lib/firebase/admin';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const email = searchParams.get('email');

    if (!email) {
      return NextResponse.json(
        { error: 'Email parameter is missing.' },
        { status: 400 }
      );
    }

    const db = getAdminDb();
    const emailClean = email.toLowerCase().trim();
    const leadsCollection = db.collection('leads');

    // Find lead by email
    const leadSnap = await leadsCollection
      .where('email', '==', emailClean)
      .limit(1)
      .get();

    if (leadSnap.empty) {
      return NextResponse.json(
        { error: 'Subscription not found.' },
        { status: 404 }
      );
    }

    // Delete subscription record to unsubscribe (or update status flag if desired)
    const docId = leadSnap.docs[0].id;
    await leadsCollection.doc(docId).delete();

    return NextResponse.json(
      { success: true, message: 'You have been successfully unsubscribed from early access mailings.' },
      { status: 200 }
    );
  } catch (error: any) {
    console.error('Unsubscribe API Route Error:', error);
    return NextResponse.json(
      { error: error.message || 'Server error occurred during request.' },
      { status: 500 }
    );
  }
}
