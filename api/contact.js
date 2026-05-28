const nodemailer = require('nodemailer');
const mailgunTransport = require('nodemailer-mailgun-transport');

export default async function handler(req, res) {
  if (req.method === 'POST') {
    const transport = mailgunTransport({
      auth: {
        api_key: process.env.MAILGUN_API_KEY,
        domain: process.env.MAILGUN_DOMAIN
      }
    });

    const transporter = nodemailer.createTransport(transport);

    const { name, email, phone, service, details } = req.body;

    const mailOptions = {
      from: 'noreply@familyroofingremodeling.com',
      to: 'danielw@blvckdlphn.com',
      replyTo: email,
      subject: `New Request from ${name}`,
      html: `
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Phone:</strong> ${phone}</p>
        <p><strong>Service:</strong> ${service}</p>
        <p><strong>Details:</strong></p>
        <p>${details}</p>
      `
    };

    try {
      const info = await transporter.sendMail(mailOptions);
      res.status(200).send('Email sent: ' + info.response);
    } catch (error) {
      console.error('Error sending email:', error);
      res.status(500).send(error.toString());
    }
  } else if (req.method === 'GET') {
    res.status(200).send('This is the contact API endpoint.');
  } else {
    res.setHeader('Allow', ['POST', 'GET']);
    res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}
