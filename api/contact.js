const nodemailer = require('nodemailer');

module.exports = async (req, res) => {
  // CORS Headers
  res.setHeader('Access-Control-Allow-Credentials', 'true');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,POST');
  res.setHeader(
    'Access-Control-Allow-Headers',
    'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version'
  );

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method === 'GET') {
    return res.status(200).json({
      email: 'shawaizali788@gmail.com',
      github: 'https://github.com/Shawaiz788',
      linkedin: 'https://www.linkedin.com/in/shawaiz-ali-rehman-52227427b/'
    });
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, error: 'Method Not Allowed' });
  }

  const { name, email, message } = req.body || {};

  if (!name || !email || !message) {
    return res.status(400).json({
      success: false,
      error: 'Please fill in all fields (name, email, message).'
    });
  }

  // Check if SMTP environment variables are configured
  if (!process.env.GMAIL_USER || !process.env.GMAIL_PASS) {
    console.error('SMTP Error: GMAIL_USER or GMAIL_PASS missing from environment variables.');
    return res.status(500).json({
      success: false,
      error: 'Server Error: SMTP credentials (GMAIL_USER / GMAIL_PASS) are not configured in Vercel Environment Variables.'
    });
  }

  try {
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.GMAIL_USER,
        pass: process.env.GMAIL_PASS
      }
    });

    const mailOptions = {
      from: process.env.GMAIL_USER,
      to: process.env.GMAIL_USER,
      replyTo: email,
      subject: `Portfolio Contact Form: ${name}`,
      text: `Name: ${name}\nEmail: ${email}\nMessage: ${message}`
    };

    await transporter.sendMail(mailOptions);
    return res.status(200).json({ success: true, message: 'Message sent successfully!' });
  } catch (error) {
    console.error('Nodemailer error:', error);
    return res.status(500).json({
      success: false,
      error: `Server Error: Failed to send email via SMTP (${error.message || 'Authentication error'}).`
    });
  }
};
