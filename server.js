import express from 'express';
import cors from 'cors';
import sqlite3 from 'sqlite3';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3001;
const JWT_SECRET = 'your-secret-key-here';

app.use(cors());
app.use(express.json());

// Initialize SQLite database in-memory
const db = new sqlite3.Database(':memory:');

// Create tables and insert default admin
db.serialize(() => {
  // Admins
  db.run(`CREATE TABLE admins (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT UNIQUE,
    password TEXT,
    name TEXT
  )`);

  // Owners
  db.run(`CREATE TABLE owners (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    first_name TEXT,
    middle_name TEXT,
    last_name TEXT,
    email TEXT,
    phone TEXT,
    mobile TEXT,
    username TEXT,
    id_number TEXT,
    id_expiry TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);

  // Tenants
  db.run(`CREATE TABLE tenants (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    first_name TEXT,
    middle_name TEXT,
    last_name TEXT,
    email TEXT,
    phone TEXT,
    mobile TEXT,
    username TEXT,
    id_number TEXT,
    id_expiry TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);

  // Properties
  db.run(`CREATE TABLE properties (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    property_type TEXT,
    property_stage TEXT,
    property_name TEXT,
    building_number TEXT,
    plot_number TEXT,
    title_deed TEXT,
    number_of_floors INTEGER,
    plot_size TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);

  // Units
  db.run(`CREATE TABLE units (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    property_id INTEGER,
    unit_number TEXT,
    unit_type TEXT,
    status TEXT DEFAULT 'Available',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (property_id) REFERENCES properties (id)
  )`);

  // Leases
  db.run(`CREATE TABLE leases (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    tenant_id INTEGER,
    unit_id INTEGER,
    property_id INTEGER,
    start_date DATE,
    monthly_rent DECIMAL(10,2),
    contract_type TEXT,
    status TEXT DEFAULT 'Active',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (tenant_id) REFERENCES tenants (id),
    FOREIGN KEY (unit_id) REFERENCES units (id),
    FOREIGN KEY (property_id) REFERENCES properties (id)
  )`);

  // Default admin
  const hashedPassword = bcrypt.hashSync('admin123', 10);
  db.run(
    `INSERT INTO admins (username, password, name) VALUES (?, ?, ?)`,
    ['admin', hashedPassword, 'Alex Johnson']
  );
});

// Middleware to verify JWT
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];
  if (!token) return res.sendStatus(401);

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) return res.sendStatus(403);
    req.user = user;
    next();
  });
};

// Auth route
app.post('/api/auth/login', (req, res) => {
  const { username, password } = req.body;

  db.get('SELECT * FROM admins WHERE username = ?', [username], (err, user) => {
    if (err) return res.status(500).json({ error: 'Database error' });

    if (!user || !bcrypt.compareSync(password, user.password)) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const token = jwt.sign(
      { id: user.id, username: user.username },
      JWT_SECRET
    );

    res.json({
      token,
      user: {
        id: user.id,
        username: user.username,
        name: user.name
      }
    });
  });
});

// Owners routes
app.get('/api/owners', authenticateToken, (req, res) => {
  db.all('SELECT * FROM owners ORDER BY created_at DESC', (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

app.post('/api/owners', authenticateToken, (req, res) => {
  const { first_name, middle_name, last_name, email, phone, mobile, username, id_number, id_expiry } = req.body;

  const sql = `INSERT INTO owners (first_name, middle_name, last_name, email, phone, mobile, username, id_number, id_expiry) 
               VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`;

  db.run(sql, [first_name, middle_name, last_name, email, phone, mobile, username, id_number, id_expiry], function(err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ id: this.lastID, message: 'Owner created successfully' });
  });
});

// Tenants routes
app.get('/api/tenants', authenticateToken, (req, res) => {
  db.all('SELECT * FROM tenants ORDER BY created_at DESC', (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

app.post('/api/tenants', authenticateToken, (req, res) => {
  const { first_name, middle_name, last_name, email, phone, mobile, username, id_number, id_expiry } = req.body;

  const sql = `INSERT INTO tenants (first_name, middle_name, last_name, email, phone, mobile, username, id_number, id_expiry) 
               VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`;

  db.run(sql, [first_name, middle_name, last_name, email, phone, mobile, username, id_number, id_expiry], function(err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ id: this.lastID, message: 'Tenant created successfully' });
  });
});

// Properties routes
app.get('/api/properties', authenticateToken, (req, res) => {
  db.all('SELECT * FROM properties ORDER BY created_at DESC', (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

app.post('/api/properties', authenticateToken, (req, res) => {
  const { property_type, property_stage, property_name, building_number, plot_number, title_deed, number_of_floors, plot_size } = req.body;

  const sql = `INSERT INTO properties (property_type, property_stage, property_name, building_number, plot_number, title_deed, number_of_floors, plot_size) 
               VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`;

  db.run(sql, [property_type, property_stage, property_name, building_number, plot_number, title_deed, number_of_floors, plot_size], function(err) {
    if (err) return res.status(500).json({ error: err.message });

    // Create two units for the property
    const unitSql = `INSERT INTO units (property_id, unit_number, unit_type) VALUES (?, ?, ?)`;
    db.run(unitSql, [this.lastID, 'Unit 1', 'Apartment']);
    db.run(unitSql, [this.lastID, 'Unit 2', 'Apartment']);

    res.json({ id: this.lastID, message: 'Property created successfully with 2 units' });
  });
});

// Units routes
app.get('/api/units', authenticateToken, (req, res) => {
  const sql = `SELECT u.*, p.property_name 
               FROM units u 
               JOIN properties p ON u.property_id = p.id 
               ORDER BY u.created_at DESC`;

  db.all(sql, (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

// Leases routes
app.get('/api/leases', authenticateToken, (req, res) => {
  const sql = `SELECT l.*, 
               t.first_name || ' ' || t.last_name as tenant_name,
               u.unit_number,
               p.property_name
               FROM leases l
               JOIN tenants t ON l.tenant_id = t.id
               JOIN units u ON l.unit_id = u.id
               JOIN properties p ON l.property_id = p.id
               ORDER BY l.created_at DESC`;

  db.all(sql, (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

app.post('/api/leases', authenticateToken, (req, res) => {
  const { tenant_id, unit_id, property_id, start_date, monthly_rent, contract_type } = req.body;

  // First, update unit status to Occupied
  db.run('UPDATE units SET status = ? WHERE id = ?', ['Occupied', unit_id], (err) => {
    if (err) return res.status(500).json({ error: err.message });

    // Then create the lease
    const sql = `INSERT INTO leases (tenant_id, unit_id, property_id, start_date, monthly_rent, contract_type) 
                 VALUES (?, ?, ?, ?, ?, ?)`;

    db.run(sql, [tenant_id, unit_id, property_id, start_date, monthly_rent, contract_type], function(err) {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ id: this.lastID, message: 'Lease created successfully' });
    });
  });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
