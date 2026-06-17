import { Router, type IRouter } from "express";
import { Resend } from "resend";

const router: IRouter = Router();

router.post("/contact", async (req, res) => {
  const { name, organisation, email, enquiry_type, message } = req.body as {
    name: string;
    organisation?: string;
    email: string;
    enquiry_type: string;
    message: string;
  };

  if (!name || !email || !enquiry_type || !message) {
    res.status(400).json({ error: "Missing required fields" });
    return;
  }

  const apiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_EMAIL ?? "lindsaybottoms@gmail.com";

  if (!apiKey) {
    req.log.warn("RESEND_API_KEY not set — email not sent");
    res.status(503).json({ error: "Email service not configured" });
    return;
  }

  const resend = new Resend(apiKey);

  const orgLine = organisation ? `\nOrganisation: ${organisation}` : "";

  const { error } = await resend.emails.send({
    from: "En Garde Wellbeing <onboarding@resend.dev>",
    to: toEmail,
    replyTo: email,
    subject: `New enquiry: ${enquiry_type} — from ${name}`,
    text: [
      `New enquiry via En Garde Wellbeing`,
      ``,
      `Name: ${name}${orgLine}`,
      `Email: ${email}`,
      `Enquiry type: ${enquiry_type}`,
      ``,
      `Message:`,
      message,
    ].join("\n"),
    html: `
      <div style="font-family: sans-serif; max-width: 600px; color: #1a1a1a;">
        <h2 style="color: #1a6b6b; margin-bottom: 4px;">New enquiry via En Garde Wellbeing</h2>
        <hr style="border: none; border-top: 1px solid #e5e7eb; margin: 16px 0;" />
        <table style="border-collapse: collapse; width: 100%; margin-bottom: 20px;">
          <tr><td style="padding: 6px 0; color: #6b7280; width: 140px;">Name</td><td style="padding: 6px 0; font-weight: 600;">${name}</td></tr>
          ${organisation ? `<tr><td style="padding: 6px 0; color: #6b7280;">Organisation</td><td style="padding: 6px 0;">${organisation}</td></tr>` : ""}
          <tr><td style="padding: 6px 0; color: #6b7280;">Email</td><td style="padding: 6px 0;"><a href="mailto:${email}" style="color: #1a6b6b;">${email}</a></td></tr>
          <tr><td style="padding: 6px 0; color: #6b7280;">Enquiry type</td><td style="padding: 6px 0;">${enquiry_type}</td></tr>
        </table>
        <div style="background: #f9fafb; border-left: 3px solid #1a6b6b; padding: 16px; border-radius: 4px;">
          <p style="margin: 0; white-space: pre-wrap;">${message}</p>
        </div>
        <hr style="border: none; border-top: 1px solid #e5e7eb; margin: 24px 0;" />
        <p style="color: #9ca3af; font-size: 12px;">Sent from engardewellbeing.co.uk · Reply to this email to respond directly to ${name}.</p>
      </div>
    `,
  });

  if (error) {
    req.log.error({ error }, "Failed to send contact email");
    res.status(500).json({ error: "Failed to send email" });
    return;
  }

  res.json({ ok: true });
});

export default router;
