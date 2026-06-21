const express = require('express');
const router = express.Router();
const nodemailer = require('nodemailer');
const db = require('../db/database');

// POST /api/reservations
router.post('/', async (req, res) => {
  const { name, phone, date, time, guests, comment } = req.body;

  if (!name || !phone || !date || !time || !guests) {
    return res.status(400).json({ error: 'გთხოვთ შეავსოთ ყველა სავალდებულო ველი' });
  }

  try {
    // DB-ში ჩაწერა
    const saved = db.addReservation({ name, phone, date, time, guests, comment });
    console.log('ახალი ჯავშანი შენახულია:', saved);

    // Email გაგზავნა (თუ კონფიგურირებულია)
    if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {
      try {
        const transporter = nodemailer.createTransport({
          service: 'gmail',
          auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_PASS,
          },
        });

        await transporter.sendMail({
          from: process.env.EMAIL_USER,
          to: process.env.EMAIL_USER,
          subject: `ახალი ჯავშანი — ${name}`,
          html: `
            <h2>ახალი ჯავშანი</h2>
            <p><b>სახელი:</b> ${name}</p>
            <p><b>ტელეფონი:</b> ${phone}</p>
            <p><b>თარიღი:</b> ${date}</p>
            <p><b>საათი:</b> ${time}</p>
            <p><b>სტუმრები:</b> ${guests}</p>
            <p><b>კომენტარი:</b> ${comment || '—'}</p>
          `,
        });
      } catch (emailError) {
        console.error('Email-ის გაგზავნის შეცდომა (ჯავშანი მაინც შენახულია):', emailError.message);
      }
    }

    res.json({ success: true, message: 'ჯავშანი წარმატებით გაიგზავნა!' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'სერვერის შეცდომა' });
  }
});

// GET /api/reservations
router.get('/', (req, res) => {
  const reservations = db.getAllReservations();
  res.json({ reservations });
});

// DELETE /api/reservations/:id
router.delete('/:id', (req, res) => {
  const reservations = db.deleteReservation(req.params.id);
  res.json({ success: true, reservations });
});

module.exports = router;