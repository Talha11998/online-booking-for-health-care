const nodemailer = require('nodemailer');
const cron = require('node-cron');

// setup transporter
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: 'ktalhahussain98@gmail.com',
    pass: 'ucyi hltl nsos anja'
  }
});

// cron job runs every 15 minutes
cron.schedule('*/15 * * * *', async () => {
  const upcoming = await db.query(`
    SELECT a.appointment_id, a.date, a.time, u.email
    FROM appointments a
    JOIN users u ON a.user_id = u.user_id
    WHERE a.reminder_sent = FALSE
      AND TIMESTAMP(a.date, a.time) BETWEEN NOW() AND DATE_ADD(NOW(), INTERVAL 1 HOUR)
  `);

  for (let appt of upcoming) {
    await transporter.sendMail({
      from: 'ktalhahussain98@gmail.com',
      to: appt.email,
      subject: `Reminder: Upcoming Appointment`,
      text: `Hello! You have an appointment scheduled on ${appt.date} at ${appt.time}.`
    });

    await db.query("UPDATE appointments SET reminder_sent = TRUE WHERE appointment_id = ?", [appt.appointment_id]);
  }
});