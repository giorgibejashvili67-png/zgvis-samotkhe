const fs = require('fs');
const path = require('path');

const DB_PATH = path.join(__dirname, 'reservations.json');

// თუ ფაილი არ არსებობს, შევქმნათ ცარიელი
function ensureDB() {
  if (!fs.existsSync(DB_PATH)) {
    fs.writeFileSync(DB_PATH, JSON.stringify([], null, 2));
  }
}

// ყველა ჯავშნის წაკითხვა
function getAllReservations() {
  ensureDB();
  const data = fs.readFileSync(DB_PATH, 'utf-8');
  return JSON.parse(data);
}

// ახალი ჯავშნის დამატება
function addReservation(reservation) {
  ensureDB();
  const reservations = getAllReservations();

  const newReservation = {
    id: Date.now(),
    ...reservation,
    createdAt: new Date().toISOString(),
  };

  reservations.unshift(newReservation); // ახალი თავში ჩაემატოს
  fs.writeFileSync(DB_PATH, JSON.stringify(reservations, null, 2));

  return newReservation;
}

// ჯავშნის წაშლა (id-ით)
function deleteReservation(id) {
  ensureDB();
  const reservations = getAllReservations();
  const filtered = reservations.filter(r => r.id !== Number(id));
  fs.writeFileSync(DB_PATH, JSON.stringify(filtered, null, 2));
  return filtered;
}

module.exports = {
  getAllReservations,
  addReservation,
  deleteReservation,
};