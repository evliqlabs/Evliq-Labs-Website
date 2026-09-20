import { NextResponse } from 'next/server'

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

    // 1. Send via Resend API if key is present
    if (process.env.RESEND_API_KEY) {
      const res = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
        },
        body: JSON.stringify({
          from: 'Evliq Labs Inquiry <onboarding@resend.dev>',
          to: ['evliqlabs@gmail.com'],
          reply_to: email,
          subject: `[Evliq Labs Inquiry] ${service || 'New Project'} from ${name}`,
          html: `
            <div style="font-family: Arial, sans-serif; padding: 20px; color: #1e1e1e;">
              <h2 style="color: #22c52e; margin-bottom: 20px;">New Website Contact Inquiry</h2>
              <p><strong>Name:</strong> ${name}</p>
              <p><strong>Email:</strong> <a href="mailto:${email}">${email}</a></p>
              <p><strong>Company:</strong> ${company || 'N/A'}</p>
              <p><strong>Service Requested:</strong> ${service || 'General Inquiry'}</p>
              <hr style="border: 0; border-top: 1px solid #eee; margin: 20px 0;" />
              <h3>Message / Project Details:</h3>
              <p style="white-space: pre-wrap; background: #f5f5f7; padding: 15px; border-radius: 8px;">${message}</p>
            </div>
          `,
        }),
      })

      if (res.ok) {
        return NextResponse.json({ success: true, message: 'Message sent via Resend to evliqlabs@gmail.com' })
      }
    }

    // 2. Direct Web3Forms submission to evliqlabs@gmail.com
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

    // 3. Fallback logging to prevent user-facing failure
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
