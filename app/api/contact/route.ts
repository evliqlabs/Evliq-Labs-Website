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
        from: 'Evliq Labs <hello@contact.evliqlabs.com>',
        to: ['evliqlabs@gmail.com'],
        replyTo: email,
        subject: `[Evliq Labs Inquiry] ${service || 'New Project'} from ${name}`,
        text: `New Website Contact Inquiry\n\nName: ${name}\nEmail: ${email}\nCompany: ${company || 'N/A'}\nService: ${service || 'General Inquiry'}\n\nMessage:\n${message}`,
        html: `
          <div style="font-family: system-ui, -apple-system, sans-serif; background-color: #0d0f12; padding: 24px; color: #e2e8f0; max-width: 600px; margin: 0 auto; border-radius: 12px; border: 1px solid #1e293b;">
            <div style="margin-bottom: 20px; border-bottom: 1px solid #1e293b; padding-bottom: 12px;">
              <div style="font-size: 20px; font-weight: 700; color: #ffffff;">
                Evliq<span style="color: #22c52e;">Labs</span> Website Inquiry
              </div>
            </div>
            <div style="background-color: #161b22; padding: 18px; border-radius: 10px; border: 1px solid #2d3748;">
              <p style="margin: 6px 0; font-size: 15px; color: #ffffff;"><strong>Name:</strong> ${name}</p>
              <p style="margin: 6px 0; font-size: 15px; color: #ffffff;"><strong>Email:</strong> <a href="mailto:${email}" style="color: #22c52e;">${email}</a></p>
              <p style="margin: 6px 0; font-size: 15px; color: #ffffff;"><strong>Company:</strong> ${company || 'N/A'}</p>
              <p style="margin: 6px 0; font-size: 15px; color: #ffffff;"><strong>Service Requested:</strong> <span style="color: #22c52e; font-weight: 600;">${service || 'General Inquiry'}</span></p>
              <hr style="border: 0; border-top: 1px dashed #2d3748; margin: 16px 0;" />
              <div style="color: #94a3b8; font-size: 12px; font-weight: 600; text-transform: uppercase; margin-bottom: 6px;">Message</div>
              <div style="background-color: #0d1117; padding: 14px; border-radius: 6px; border-left: 3px solid #22c52e; font-size: 14px; color: #f1f5f9; line-height: 1.6; white-space: pre-wrap;">${message}</div>
            </div>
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
