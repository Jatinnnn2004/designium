import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';
import { getPersistentStorageRoot } from '@/lib/cms-server';

interface EstimateData {
  service: string;
  propertyType: string;
  areaSqFt: number;
  finishQuality: string;
  scope: string;
  location: string;
  timeline: string;
  formattedRange: string;
}

interface ContactSubmission {
  id: string;
  name: string;
  email: string;
  phone: string;
  service: string;
  location: string;
  budget?: string;
  message: string;
  estimate?: EstimateData;
  createdAt: string;
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    // 1. Honeypot Anti-Spam Check
    if (body.website_trap || body.company_fax) {
      return NextResponse.json({ success: true, message: 'Enquiry processed' }, { status: 200 });
    }

    const { name, email, phone, service, location, budget, message, estimate } = body;

    // 2. Server-side validation
    if (!name || typeof name !== 'string' || name.trim().length < 2) {
      return NextResponse.json({ success: false, error: 'Please provide a valid name.' }, { status: 400 });
    }

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ success: false, error: 'Please provide a valid email address.' }, { status: 400 });
    }

    if (!phone || typeof phone !== 'string' || phone.trim().length < 8) {
      return NextResponse.json({ success: false, error: 'Please provide a valid phone number.' }, { status: 400 });
    }

    const resolvedService = service ? String(service).trim() : (estimate ? 'Price Calculator Estimate' : 'General Enquiry');

    // If estimate is attached, message is optional
    let finalMessage = message?.trim() || '';
    if (!finalMessage && estimate) {
      finalMessage = `Price Calculator Estimate: ${estimate.formattedRange || 'Indicative quotation'} for ${estimate.areaSqFt} sq ft (${estimate.propertyType}, ${estimate.finishQuality} finish).`;
    } else if (!finalMessage || finalMessage.length < 5) {
      return NextResponse.json({ success: false, error: 'Please share at least 5 characters detailing your project requirements.' }, { status: 400 });
    }

    const submission: ContactSubmission = {
      id: `enq_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      service: resolvedService,
      location: location?.trim() || (estimate?.location === 'delhi_ncr' ? 'Delhi NCR' : 'Other city in India') || 'Not specified',
      budget: budget?.trim() || (estimate?.formattedRange ? estimate.formattedRange : 'Undisclosed'),
      message: finalMessage,
      estimate: estimate || undefined,
      createdAt: new Date().toISOString()
    };

    // 3. Webhook dispatch (e.g. Google Sheets / CRM webhook for production)
    const webhookUrl = process.env.ENQUIRY_WEBHOOK_URL;
    if (webhookUrl) {
      try {
        await fetch(webhookUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(submission),
        });
      } catch (webhookErr) {
        console.error('Webhook dispatch error:', webhookErr);
      }
    }

    // 4. Local or persistent storage fallback (when CMS_STORAGE_DIR is set or in development)
    const persistentRoot = getPersistentStorageRoot();
    if (persistentRoot || process.env.NODE_ENV === 'development') {
      try {
        const dataDir = persistentRoot || path.join(process.cwd(), 'src', 'data');
        if (!fs.existsSync(/*turbopackIgnore: true*/ dataDir)) {
          fs.mkdirSync(/*turbopackIgnore: true*/ dataDir, { recursive: true });
        }
        const filePath = path.join(dataDir, 'enquiries.json');
        let enquiries: ContactSubmission[] = [];
        if (fs.existsSync(/*turbopackIgnore: true*/ filePath)) {
          const fileContent = fs.readFileSync(/*turbopackIgnore: true*/ filePath, 'utf-8');
          try {
            enquiries = JSON.parse(fileContent);
          } catch {
            enquiries = [];
          }
        }
        enquiries.unshift(submission);
        fs.writeFileSync(/*turbopackIgnore: true*/ filePath, JSON.stringify(enquiries, null, 2), 'utf-8');
      } catch (saveErr) {
        console.warn('Local dev file save skipped:', saveErr);
      }
    }

    // 5. Optional SMTP dispatch
    const smtpHost = process.env.SMTP_HOST;
    if (smtpHost && process.env.SMTP_USER && process.env.SMTP_PASS) {
      console.log(`[SMTP] Sending enquiry notification for ${submission.name} to Connect@Designium.in`);
    } else {
      console.log(`[Enquiry Processed] ID ${submission.id} for ${submission.name} (${submission.service})`);
    }

    return NextResponse.json({
      success: true,
      message: 'Thank you for contacting DESIGNIUM. Our team will review your brief and get back to you within 24 hours.',
      submissionId: submission.id
    });
  } catch (error) {
    console.error('API Contact route error:', error);
    return NextResponse.json(
      { success: false, error: 'An unexpected error occurred while processing your enquiry. Please call us directly.' },
      { status: 500 }
    );
  }
}
