import { NextRequest, NextResponse } from 'next/server';
import { Resend } from 'resend';

// Add FormData interface
interface FormData {
    fullName: string;
    email: string;
    phone: string;
    jobTitle: string;
    companyName: string;
    companySize: string;
    industry: string;
    website: string;
    problemStatement: string;
    currentSolution: string;
    interestedFeatures: string[];
    timeline: string;
    demoDate: string;
    demoTime: string;
    timeZone: string;
    additionalParticipants: string;
}

export async function POST(req: NextRequest) {
    // Instantiate resend at runtime
    const resend = new Resend(process.env.RESEND_API_KEY);
    const data = await req.json() as FormData;

    try {
        const { fullName, email, ...rest } = data;
        const result = await resend.emails.send({
            from: 'Ben Parker <no-reply@saas-product.xyz>',
            to: ['ben@webflow.com'],
            subject: `New Demo Booking from ${fullName}`,
            html: `
        <h2>New Demo Booking</h2>
        <p><strong>Name:</strong> ${fullName}</p>
        <p><strong>Email:</strong> ${email}</p>
        <pre>${JSON.stringify(rest, null, 2)}</pre>
      `,
        });
        return NextResponse.json({ success: true, result });
    } catch (error) {
        let message = 'Unknown error';
        if (error instanceof Error) {
            message = error.message;
        } else if (typeof error === 'string') {
            message = error;
        }
        return NextResponse.json({ success: false, error: message }, { status: 500 });
    }
}
