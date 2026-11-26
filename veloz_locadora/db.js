const Database = require('better-sqlite3');
const path = require('node:path');
const db = new Database(process.env.DB_PATH || path.join(__dirname, 'data', 'veloz.sqlite'));
db.pragma('foreign_keys = ON');
db.pragma('journal_mode = WAL');
db.exec(`
CREATE TABLE IF NOT EXISTS sellers (id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT NOT NULL, email TEXT NOT NULL UNIQUE COLLATE NOCASE, password_hash TEXT NOT NULL, created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE IF NOT EXISTS customers (id INTEGER PRIMARY KEY AUTOINCREMENT, seller_id INTEGER NOT NULL REFERENCES sellers(id) ON DELETE CASCADE, name TEXT NOT NULL, document_type TEXT NOT NULL CHECK(document_type IN ('CPF','RG')), document_number TEXT NOT NULL, phone TEXT, email TEXT, created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP, UNIQUE(seller_id, document_type, document_number));
CREATE TABLE IF NOT EXISTS vehicles (id INTEGER PRIMARY KEY, name TEXT NOT NULL, category TEXT NOT NULL, daily_price REAL NOT NULL, transmission TEXT NOT NULL, seats INTEGER NOT NULL, bags INTEGER NOT NULL, image_url TEXT);
CREATE TABLE IF NOT EXISTS reservations (id INTEGER PRIMARY KEY AUTOINCREMENT, code TEXT NOT NULL UNIQUE, customer_name TEXT NOT NULL, customer_email TEXT NOT NULL, customer_phone TEXT NOT NULL, vehicle_id INTEGER NOT NULL REFERENCES vehicles(id), pickup_date TEXT NOT NULL, return_date TEXT NOT NULL, pickup_location TEXT NOT NULL, total REAL NOT NULL, status TEXT NOT NULL DEFAULT 'Pendente', created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP, CHECK(return_date > pickup_date));
`);
const count = db.prepare('SELECT COUNT(*) n FROM vehicles').get().n;
if (!count) {
 const insert = db.prepare('INSERT INTO vehicles(id,name,category,daily_price,transmission,seats,bags,image_url) VALUES(?,?,?,?,?,?,?,?)');
 [
 [1,'Volvo XC40','SUV',389,'Automático',5,3,'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=1000'],
 [2,'BMW Série 3','Sedã',459,'Automático',5,3,'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=1000'],
 [3,'Jeep Compass','SUV',329,'Automático',5,3,'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=1000'],
 [4,'Honda Civic','Sedã',279,'Automático',5,3,'https://images.unsplash.com/photo-1590362891991-f776e747a588?w=1000'],
 [5,'Hyundai HB20','Econômico',159,'Manual',5,2,'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1000'],
 [6,'Chevrolet Onix','Compacto',169,'Automático',5,2,'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=1000']
 ].forEach(v=>insert.run(...v));
}
module.exports = db;
