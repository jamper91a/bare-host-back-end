import { Injectable, Logger } from '@nestjs/common';
import * as nodemailer from 'nodemailer';

@Injectable()
export class EmailService {
  private readonly logger = new Logger(EmailService.name);
  private transporter: nodemailer.Transporter;

  constructor() {
    this.transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST ?? 'smtp.gmail.com',
      port: parseInt(process.env.SMTP_PORT ?? '587'),
      secure: false,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });
  }

  async sendSignupNotification(data: {
    fullName: string;
    email: string;
    company?: string;
    domain?: string;
    notes?: string;
    package: string;
  }): Promise<void> {
    const to = process.env.NOTIFICATION_EMAIL ?? 'admin@barehost.nz';

    const html = `
      <h2>New hosting request — BareHost NZ</h2>
      <table style="border-collapse:collapse;width:100%;max-width:500px;">
        <tr><td style="padding:8px;font-weight:bold;border-bottom:1px solid #eee;">Name</td><td style="padding:8px;border-bottom:1px solid #eee;">${data.fullName}</td></tr>
        <tr><td style="padding:8px;font-weight:bold;border-bottom:1px solid #eee;">Email</td><td style="padding:8px;border-bottom:1px solid #eee;"><a href="mailto:${data.email}">${data.email}</a></td></tr>
        <tr><td style="padding:8px;font-weight:bold;border-bottom:1px solid #eee;">Package</td><td style="padding:8px;border-bottom:1px solid #eee;">${data.package}</td></tr>
        ${data.company ? `<tr><td style="padding:8px;font-weight:bold;border-bottom:1px solid #eee;">Company</td><td style="padding:8px;border-bottom:1px solid #eee;">${data.company}</td></tr>` : ''}
        ${data.domain ? `<tr><td style="padding:8px;font-weight:bold;border-bottom:1px solid #eee;">Domain</td><td style="padding:8px;border-bottom:1px solid #eee;">${data.domain}</td></tr>` : ''}
        ${data.notes ? `<tr><td style="padding:8px;font-weight:bold;border-bottom:1px solid #eee;">Notes</td><td style="padding:8px;border-bottom:1px solid #eee;">${data.notes}</td></tr>` : ''}
      </table>
      <p style="margin-top:24px;color:#666;">Log in to the admin panel to manage this account.</p>
    `;

    try {
      await this.transporter.sendMail({
        from: `"BareHost NZ" <${process.env.SMTP_USER}>`,
        to,
        subject: `New hosting request: ${data.fullName} (${data.package})`,
        html,
      });
      this.logger.log(`Notification sent to ${to}`);
    } catch (err) {
      this.logger.error('Failed to send notification email', err);
    }
  }
}
