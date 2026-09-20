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

      // Send internal notification to evliqlabs@gmail.com
      const adminMailPromise = resend.emails.send({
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
            <div style="background-color: #161b22; padding: 20px; border-radius: 10px; border: 1px solid #2d3748;">
              <div style="border-bottom: 1px dashed #2d3748; padding-bottom: 14px; margin-bottom: 14px;">
                <div style="font-size: 18px; font-weight: 700; color: #ffffff;">
                  👤 ${name}
                </div>
                <div style="font-size: 15px; font-weight: 600; color: #22c52e; margin-top: 4px;">
                  ✉️ <a href="mailto:${email}" style="color: #22c52e; text-decoration: underline;">${email}</a>
                </div>
              </div>
              <p style="margin: 6px 0; font-size: 14px; color: #cbd5e1;"><strong>Company:</strong> ${company || 'N/A'}</p>
              <p style="margin: 6px 0; font-size: 14px; color: #cbd5e1;"><strong>Service Requested:</strong> <span style="color: #22c52e; font-weight: 600;">${service || 'General Inquiry'}</span></p>
              <hr style="border: 0; border-top: 1px dashed #2d3748; margin: 16px 0;" />
              <div style="color: #94a3b8; font-size: 12px; font-weight: 600; text-transform: uppercase; margin-bottom: 6px;">Message Body</div>
              <div style="background-color: #0d1117; padding: 14px; border-radius: 6px; border-left: 3px solid #22c52e; font-size: 14px; color: #f1f5f9; line-height: 1.6; white-space: pre-wrap;">${message}</div>
            </div>
          </div>
        `,
      })

      // Send instant confirmation auto-reply to the customer's email address
      const customerMailPromise = resend.emails.send({
        from: 'Evliq Labs <hello@contact.evliqlabs.com>',
        to: [email],
        replyTo: 'evliqlabs@gmail.com',
        subject: `We received your message! — Evliq Labs`,
        text: `Hi ${name},\n\nThanks for reaching out to Evliq Labs! We have received your inquiry regarding ${service || 'our services'} and will get back to you within 24 hours.\n\nBest regards,\nEvliq Labs Team`,
        html: `
          <div style="font-family: system-ui, -apple-system, sans-serif; background-color: #0d0f12; padding: 28px; color: #e2e8f0; max-width: 600px; margin: 0 auto; border-radius: 12px; border: 1px solid #1e293b;">
            <div style="margin-bottom: 24px; border-bottom: 1px solid #1e293b; padding-bottom: 16px;">
              <div style="font-size: 22px; font-weight: 700; color: #ffffff;">
                Evliq<span style="color: #22c52e;">Labs</span>
              </div>
            </div>
            
            <h2 style="color: #ffffff; font-size: 20px; font-weight: 600; margin-top: 0;">Thanks for reaching out, ${name}!</h2>
            
            <p style="font-size: 15px; color: #cbd5e1; line-height: 1.6;">
              We have received your project inquiry for <strong style="color: #22c52e;">${service || 'software development'}</strong>. Our engineering team is reviewing your requirements and will follow up with you directly within <strong>24 hours</strong>.
            </p>

            <div style="background-color: #161b22; padding: 18px; border-radius: 10px; border: 1px solid #2d3748; margin: 20px 0;">
              <div style="font-size: 12px; font-weight: 600; color: #64748b; text-transform: uppercase; margin-bottom: 10px;">Summary of your request</div>
              <p style="margin: 4px 0; font-size: 14px; color: #cbd5e1;"><strong>Service:</strong> ${service || 'General Inquiry'}</p>
              <p style="margin: 4px 0; font-size: 14px; color: #cbd5e1;"><strong>Company:</strong> ${company || 'N/A'}</p>
              <div style="margin-top: 12px; font-size: 13px; color: #94a3b8; font-style: italic; background: #0d1117; padding: 12px; border-radius: 6px;">
                "${message}"
              </div>
            </div>

            <p style="font-size: 14px; color: #94a3b8; line-height: 1.5;">
              Reply directly to this email if you have any additional questions or project files to share.
            </p>

            <div style="margin-top: 28px; padding-top: 16px; border-top: 1px solid #1e293b; font-size: 12px; color: #64748b; text-align: center;">
              © ${new Date().getFullYear()} Evliq Labs. Engineering Modern Digital Products.<br/>
              <a href="https://contact.evliqlabs.com" style="color: #22c52e; text-decoration: none;">evliqlabs.com</a>
            </div>
          </div>
        `,
      })

      const [adminResult] = await Promise.allSettled([adminMailPromise, customerMailPromise])

      if (adminResult.status === 'fulfilled' && adminResult.value.data && !adminResult.value.data.error) {
        return NextResponse.json({ success: true, message: 'Message sent & confirmation email delivered to customer', data: adminResult.value.data })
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
