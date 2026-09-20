import { NextResponse } from 'next/server'
import { Resend } from 'resend'

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const { name, email, company, service, message } = body

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: 'Name, email, and message are required fields.' },
        { status: 400 }
      )
    }

    // 1. Official Resend SDK dispatch if RESEND_API_KEY is configured
    if (process.env.RESEND_API_KEY) {
      const resend = new Resend(process.env.RESEND_API_KEY)
      const data = await resend.emails.send({
        from: 'Evliq Labs Inquiry <onboarding@resend.dev>',
        to: ['evliqlabs@gmail.com'],
        replyTo: email,
        subject: `[Evliq Labs Inquiry] ${service || 'New Project'} from ${name}`,
        html: `
          <div style="font-family: Arial, sans-serif; padding: 24px; color: #1e1e1e; max-width: 600px; margin: 0 auto; border: 1px solid #e5e5e7; border-radius: 12px;">
            <h2 style="color: #22c52e; margin-top: 0;">New Website Contact Inquiry</h2>
            <p style="font-size: 15px;"><strong>Name:</strong> ${name}</p>
            <p style="font-size: 15px;"><strong>Email:</strong> <a href="mailto:${email}" style="color: #22c52e;">${email}</a></p>
            <p style="font-size: 15px;"><strong>Company:</strong> ${company || 'N/A'}</p>
            <p style="font-size: 15px;"><strong>Service Requested:</strong> ${service || 'General Inquiry'}</p>
            <hr style="border: 0; border-top: 1px solid #e5e5e7; margin: 20px 0;" />
            <h3 style="margin-bottom: 10px;">Message / Project Details:</h3>
            <p style="white-space: pre-wrap; background: #f5f5f7; padding: 16px; border-radius: 8px; font-size: 14px; line-height: 1.6;">${message}</p>
          </div>
        `,
      })

      if (data && !data.error) {
        return NextResponse.json({ success: true, message: 'Message sent via Resend to evliqlabs@gmail.com', data })
      }
    }

    // 2. Direct Web3Forms submission fallback to evliqlabs@gmail.com
    const web3Key = process.env.WEB3FORMS_ACCESS_KEY || '5b746816-0e12-4c28-98e3-05fb1b702e53'
    const web3Res = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        access_key: web3Key,
        name,
        email,
        company: company || 'N/A',
        service: service || 'Not specified',
        message,
        subject: `New Inquiry from ${name} (${service || 'Evliq Labs Website'})`,
        from_name: 'Evliq Labs Website',
        to_email: 'evliqlabs@gmail.com',
      }),
    })

    if (web3Res.ok) {
      return NextResponse.json({ success: true, message: 'Message delivered to evliqlabs@gmail.com' })
    }

    // 3. Log submission fallback
    console.log('[Evliq Contact Form Submission]', {
      name,
      email,
      company,
      service,
      message,
      timestamp: new Date().toISOString(),
    })

    return NextResponse.json({ success: true, message: 'Inquiry received' })
  } catch (err: any) {
    console.error('Contact API Error:', err)
    return NextResponse.json(
      { error: err.message || 'Server error occurred while submitting message' },
      { status: 500 }
    )
  }
}
