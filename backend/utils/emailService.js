const nodemailer = require('nodemailer');

// Create transporter
const transporter = nodemailer.createTransport({
  service: process.env.EMAIL_SERVICE || 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASSWORD
  }
});

// Send order confirmation email
const sendOrderConfirmation = async (userEmail, orderDetails) => {
  try {
    const mailOptions = {
      from: `"Rohilla Jewels" <${process.env.EMAIL_USER}>`,
      to: userEmail,
      subject: '✨ Order Confirmation - Rohilla Jewels',
      html: `
        <div style="font-family: 'Playfair Display', serif; color: #5a4a3a; padding: 20px; background: linear-gradient(135deg, #f5f3ef 0%, #fff 100%);">
          <h1 style="color: #d4a574; text-align: center;">💎 Rohilla Jewels</h1>
          <h2>Thank you for your order!</h2>
          <p>Order ID: <strong>${orderDetails.orderId}</strong></p>
          <p>Total Amount: <strong>₹${orderDetails.totalAmount}</strong></p>
          <p>Your exquisite jewelry will be delivered soon.</p>
          <p style="color: #d4a574; font-style: italic;">Shine Beyond Time — Rohilla Jewels</p>
        </div>
      `
    };

    await transporter.sendMail(mailOptions);
    console.log('✉️ Order confirmation email sent');
  } catch (error) {
    console.error('Error sending email:', error.message);
  }
};

module.exports = { sendOrderConfirmation };
