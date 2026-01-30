const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;
const JWT_SECRET = process.env.JWT_SECRET || 'localexp-secret-key';

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// SQLite Veritabanı
const db = new sqlite3.Database('localexp.db');

// Veritabanı tablolarını oluştur
db.serialize(() => {
  // Kullanıcılar tablosu
  db.run(`CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL,
    name TEXT NOT NULL,
    phone TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);

  // Deneyimler tablosu
  db.run(`CREATE TABLE IF NOT EXISTS experiences (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    description TEXT,
    short_description TEXT,
    price DECIMAL(10,2) NOT NULL,
    location TEXT NOT NULL,
    category TEXT NOT NULL,
    image_url TEXT,
    rating DECIMAL(2,1) DEFAULT 4.5,
    review_count INTEGER DEFAULT 0,
    duration TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);

  // Rezervasyonlar tablosu
  db.run(`CREATE TABLE IF NOT EXISTS bookings (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    experience_id INTEGER NOT NULL,
    booking_date DATE NOT NULL,
    guests INTEGER NOT NULL,
    total_price DECIMAL(10,2) NOT NULL,
    status TEXT DEFAULT 'pending',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users (id),
    FOREIGN KEY (experience_id) REFERENCES experiences (id)
  )`);

  // Sepet tablosu
  db.run(`CREATE TABLE IF NOT EXISTS cart_items (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    experience_id INTEGER NOT NULL,
    quantity INTEGER DEFAULT 1,
    booking_date DATE,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users (id),
    FOREIGN KEY (experience_id) REFERENCES experiences (id)
  )`);

  // Demo veriler ekle
  insertDemoData();
});

// Demo veriler ekleme fonksiyonu
function insertDemoData() {
  const demoExperiences = [
    {
      title: 'Kapadokya Sıcak Hava Balonu Turu',
      description: 'Kapadokya\'nın eşsiz manzarasını havadan izleyin. Profesyonel pilotlarımızla güvenli ve unutulmaz bir deneyim yaşayın.',
      short_description: 'Kapadokya\'da unutulmaz balon deneyimi',
      price: 299.99,
      location: 'Kapadokya, Nevşehir',
      category: 'Macera',
      image_url: '/images/kapadokya-balon.jpg',
      duration: '3 saat'
    },
    {
      title: 'İstanbul Boğaz Turu',
      description: 'İstanbul Boğazı\'nın büyüleyici güzelliklerini tekne ile keşfedin. Tarihi yapıları ve muhteşem manzaraları görün.',
      short_description: 'Boğaz\'ın eşsiz güzelliklerini keşfedin',
      price: 89.99,
      location: 'İstanbul',
      category: 'Tekne Turu',
      image_url: '/images/bogaz-turu.jpg',
      duration: '2 saat'
    },
    {
      title: 'Antalya Antik Şehir Turu',
      description: 'Antalya\'nın tarihi dokusunu keşfedin. Kaleiçi, Hadrian Kapısı ve antik tiyatroyu gezin.',
      short_description: 'Antalya\'nın tarihi güzelliklerini keşfedin',
      price: 149.99,
      location: 'Antalya',
      category: 'Kültür',
      image_url: '/images/antalya-antik.jpg',
      duration: '4 saat'
    }
  ];

  demoExperiences.forEach(exp => {
    db.run(`INSERT OR IGNORE INTO experiences 
      (title, description, short_description, price, location, category, image_url, duration) 
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [exp.title, exp.description, exp.short_description, exp.price, exp.location, exp.category, exp.image_url, exp.duration]
    );
  });
}

// Auth middleware
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: 'Access token required' });
  }

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) return res.status(403).json({ error: 'Invalid token' });
    req.user = user;
    next();
  });
};

// API Routes

// Kullanıcı kayıt
app.post('/api/auth/register', async (req, res) => {
  try {
    const { email, password, name, phone } = req.body;
    
    if (!email || !password || !name) {
      return res.status(400).json({ error: 'Email, password and name are required' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    
    db.run(
      'INSERT INTO users (email, password, name, phone) VALUES (?, ?, ?, ?)',
      [email, hashedPassword, name, phone],
      function(err) {
        if (err) {
          if (err.message.includes('UNIQUE constraint failed')) {
            return res.status(400).json({ error: 'Email already exists' });
          }
          return res.status(500).json({ error: err.message });
        }
        
        const token = jwt.sign({ id: this.lastID, email }, JWT_SECRET);
        res.json({ 
          token, 
          user: { id: this.lastID, email, name, phone } 
        });
      }
    );
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Kullanıcı giriş
app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    
    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required' });
    }

    db.get('SELECT * FROM users WHERE email = ?', [email], async (err, user) => {
      if (err) return res.status(500).json({ error: err.message });
      if (!user) return res.status(400).json({ error: 'Invalid credentials' });

      const validPassword = await bcrypt.compare(password, user.password);
      if (!validPassword) return res.status(400).json({ error: 'Invalid credentials' });

      const token = jwt.sign({ id: user.id, email: user.email }, JWT_SECRET);
      res.json({ 
        token, 
        user: { id: user.id, email: user.email, name: user.name, phone: user.phone } 
      });
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Kullanıcı profili
app.get('/api/auth/profile', authenticateToken, (req, res) => {
  db.get('SELECT id, email, name, phone FROM users WHERE id = ?', [req.user.id], (err, user) => {
    if (err) return res.status(500).json({ error: err.message });
    if (!user) return res.status(404).json({ error: 'User not found' });
    res.json(user);
  });
});

// Deneyimler listesi
app.get('/api/experiences', (req, res) => {
  const { category, location, search } = req.query;
  let query = 'SELECT * FROM experiences WHERE 1=1';
  let params = [];

  if (category) {
    query += ' AND category = ?';
    params.push(category);
  }

  if (location) {
    query += ' AND location LIKE ?';
    params.push(`%${location}%`);
  }

  if (search) {
    query += ' AND (title LIKE ? OR description LIKE ?)';
    params.push(`%${search}%`, `%${search}%`);
  }

  query += ' ORDER BY created_at DESC';

  db.all(query, params, (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

// Deneyim detayı
app.get('/api/experiences/:id', (req, res) => {
  db.get('SELECT * FROM experiences WHERE id = ?', [req.params.id], (err, row) => {
    if (err) return res.status(500).json({ error: err.message });
    if (!row) return res.status(404).json({ error: 'Experience not found' });
    res.json(row);
  });
});

// Sepete ekleme
app.post('/api/cart/add', authenticateToken, (req, res) => {
  const { experience_id, quantity = 1, booking_date } = req.body;
  
  db.run(
    'INSERT INTO cart_items (user_id, experience_id, quantity, booking_date) VALUES (?, ?, ?, ?)',
    [req.user.id, experience_id, quantity, booking_date],
    function(err) {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ id: this.lastID, message: 'Item added to cart' });
    }
  );
});

// Sepet listesi
app.get('/api/cart', authenticateToken, (req, res) => {
  const query = `
    SELECT c.*, e.title, e.price, e.image_url, e.location 
    FROM cart_items c 
    JOIN experiences e ON c.experience_id = e.id 
    WHERE c.user_id = ?
  `;
  
  db.all(query, [req.user.id], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

// Sepetten çıkarma
app.delete('/api/cart/:id', authenticateToken, (req, res) => {
  db.run('DELETE FROM cart_items WHERE id = ? AND user_id = ?', 
    [req.params.id, req.user.id], 
    function(err) {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ message: 'Item removed from cart' });
    }
  );
});

// Rezervasyon oluşturma
app.post('/api/bookings', authenticateToken, (req, res) => {
  const { experience_id, booking_date, guests, total_price } = req.body;
  
  db.run(
    'INSERT INTO bookings (user_id, experience_id, booking_date, guests, total_price) VALUES (?, ?, ?, ?, ?)',
    [req.user.id, experience_id, booking_date, guests, total_price],
    function(err) {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ id: this.lastID, message: 'Booking created successfully' });
    }
  );
});

// Kullanıcının rezervasyonları
app.get('/api/bookings', authenticateToken, (req, res) => {
  const query = `
    SELECT b.*, e.title, e.location, e.image_url 
    FROM bookings b 
    JOIN experiences e ON b.experience_id = e.id 
    WHERE b.user_id = ? 
    ORDER BY b.created_at DESC
  `;
  
  db.all(query, [req.user.id], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'LocalExp API is running' });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// Error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});

app.listen(PORT, () => {
  console.log(`🚀 LocalExp API running on port ${PORT}`);
  console.log(`📊 Database: SQLite (localexp.db)`);
  console.log(`🌐 Health check: http://localhost:${PORT}/api/health`);
});
// Tedarikçi (Agent) API Endpoints

// Tedarikçi kaydı
app.post('/api/agents/register', async (req, res) => {
  try {
    const { email, password, name, phone, company, address } = req.body;

    // E-posta kontrolü
    db.get('SELECT id FROM agents WHERE email = ?', [email], async (err, row) => {
      if (err) {
        return res.status(500).json({ error: 'Veritabanı hatası' });
      }

      if (row) {
        return res.status(400).json({ error: 'Bu e-posta adresi zaten kayıtlı' });
      }

      // Şifreyi hashle
      const hashedPassword = await bcrypt.hash(password, 10);

      // Tedarikçiyi kaydet
      db.run(
        'INSERT INTO agents (email, password, name, phone, company, address) VALUES (?, ?, ?, ?, ?, ?)',
        [email, hashedPassword, name, phone, company, address],
        function(err) {
          if (err) {
            return res.status(500).json({ error: 'Kayıt başarısız' });
          }

          // JWT token oluştur
          const token = jwt.sign({ id: this.lastID, type: 'agent' }, JWT_SECRET);

          res.status(201).json({
            success: true,
            message: 'Tedarikçi kaydı başarılı',
            token,
            agent: {
              id: this.lastID,
              email,
              name,
              phone,
              company
            }
          });
        }
      );
    });
  } catch (error) {
    res.status(500).json({ error: 'Sunucu hatası' });
  }
});

// Tedarikçi girişi
app.post('/api/agents/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    db.get('SELECT * FROM agents WHERE email = ?', [email], async (err, agent) => {
      if (err) {
        return res.status(500).json({ error: 'Veritabanı hatası' });
      }

      if (!agent) {
        return res.status(401).json({ error: 'Geçersiz e-posta veya şifre' });
      }

      // Şifre kontrolü
      const validPassword = await bcrypt.compare(password, agent.password);
      if (!validPassword) {
        return res.status(401).json({ error: 'Geçersiz e-posta veya şifre' });
      }

      // JWT token oluştur
      const token = jwt.sign({ id: agent.id, type: 'agent' }, JWT_SECRET);

      res.json({
        success: true,
        message: 'Giriş başarılı',
        token,
        agent: {
          id: agent.id,
          email: agent.email,
          name: agent.name,
          phone: agent.phone,
          company: agent.company,
          address: agent.address
        }
      });
    });
  } catch (error) {
    res.status(500).json({ error: 'Sunucu hatası' });
  }
});

// Tedarikçi deneyim ekleme
app.post('/api/agents/experiences', authenticateAgent, (req, res) => {
  try {
    const {
      title, description, short_description, price, location, category,
      duration, capacity, quota, highlights, tour_program, included_services,
      excluded_services, cancellation_policy, weather_policy, safety_equipment,
      contact_phone, emergency_phone
    } = req.body;

    const agentId = req.agent.id;

    db.run(
      `INSERT INTO experiences (
        title, description, short_description, price, location, category,
        duration, capacity, quota, available_quota, highlights, tour_program,
        included_services, excluded_services, cancellation_policy, weather_policy,
        safety_equipment, contact_phone, emergency_phone, agent_id
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        title, description, short_description, price, location, category,
        duration, capacity, quota, quota, JSON.stringify(highlights), tour_program,
        included_services, excluded_services, cancellation_policy, weather_policy,
        safety_equipment, contact_phone, emergency_phone, agentId
      ],
      function(err) {
        if (err) {
          console.error('Experience creation error:', err);
          return res.status(500).json({ error: 'Deneyim ekleme başarısız' });
        }

        res.status(201).json({
          success: true,
          message: 'Deneyim başarıyla eklendi',
          experienceId: this.lastID
        });
      }
    );
  } catch (error) {
    console.error('Server error:', error);
    res.status(500).json({ error: 'Sunucu hatası' });
  }
});

// Tedarikçinin deneyimlerini listele
app.get('/api/agents/experiences', authenticateAgent, (req, res) => {
  const agentId = req.agent.id;

  db.all(
    'SELECT * FROM experiences WHERE agent_id = ? ORDER BY created_at DESC',
    [agentId],
    (err, experiences) => {
      if (err) {
        return res.status(500).json({ error: 'Veritabanı hatası' });
      }

      // Highlights JSON'ları parse et
      const parsedExperiences = experiences.map(exp => ({
        ...exp,
        highlights: exp.highlights ? JSON.parse(exp.highlights) : []
      }));

      res.json(parsedExperiences);
    }
  );
});

// Tedarikçi deneyim güncelleme
app.put('/api/agents/experiences/:id', authenticateAgent, (req, res) => {
  const experienceId = req.params.id;
  const agentId = req.agent.id;
  const updateData = req.body;

  // Önce deneyimin bu tedarikçiye ait olduğunu kontrol et
  db.get(
    'SELECT id FROM experiences WHERE id = ? AND agent_id = ?',
    [experienceId, agentId],
    (err, experience) => {
      if (err) {
        return res.status(500).json({ error: 'Veritabanı hatası' });
      }

      if (!experience) {
        return res.status(404).json({ error: 'Deneyim bulunamadı veya yetkiniz yok' });
      }

      // Güncelleme sorgusu oluştur
      const fields = Object.keys(updateData).filter(key => key !== 'id' && key !== 'agent_id');
      const values = fields.map(field => updateData[field]);
      const setClause = fields.map(field => `${field} = ?`).join(', ');

      db.run(
        `UPDATE experiences SET ${setClause} WHERE id = ? AND agent_id = ?`,
        [...values, experienceId, agentId],
        function(err) {
          if (err) {
            return res.status(500).json({ error: 'Güncelleme başarısız' });
          }

          res.json({
            success: true,
            message: 'Deneyim başarıyla güncellendi'
          });
        }
      );
    }
  );
});

// Tedarikçi deneyim silme
app.delete('/api/agents/experiences/:id', authenticateAgent, (req, res) => {
  const experienceId = req.params.id;
  const agentId = req.agent.id;

  db.run(
    'DELETE FROM experiences WHERE id = ? AND agent_id = ?',
    [experienceId, agentId],
    function(err) {
      if (err) {
        return res.status(500).json({ error: 'Silme başarısız' });
      }

      if (this.changes === 0) {
        return res.status(404).json({ error: 'Deneyim bulunamadı veya yetkiniz yok' });
      }

      res.json({
        success: true,
        message: 'Deneyim başarıyla silindi'
      });
    }
  );
});

// Tedarikçi rezervasyonlarını listele
app.get('/api/agents/bookings', authenticateAgent, (req, res) => {
  const agentId = req.agent.id;

  db.all(
    `SELECT b.*, e.title as experience_title, u.name as customer_name, u.email as customer_email, u.phone as customer_phone
     FROM bookings b
     JOIN experiences e ON b.experience_id = e.id
     JOIN users u ON b.user_id = u.id
     WHERE e.agent_id = ?
     ORDER BY b.created_at DESC`,
    [agentId],
    (err, bookings) => {
      if (err) {
        return res.status(500).json({ error: 'Veritabanı hatası' });
      }

      res.json(bookings);
    }
  );
});

// Tedarikçi rezervasyon durumu güncelleme
app.put('/api/agents/bookings/:id/status', authenticateAgent, (req, res) => {
  const bookingId = req.params.id;
  const agentId = req.agent.id;
  const { status } = req.body;

  // Önce rezervasyonun bu tedarikçiye ait olduğunu kontrol et
  db.get(
    `SELECT b.id FROM bookings b
     JOIN experiences e ON b.experience_id = e.id
     WHERE b.id = ? AND e.agent_id = ?`,
    [bookingId, agentId],
    (err, booking) => {
      if (err) {
        return res.status(500).json({ error: 'Veritabanı hatası' });
      }

      if (!booking) {
        return res.status(404).json({ error: 'Rezervasyon bulunamadı veya yetkiniz yok' });
      }

      // Durumu güncelle
      db.run(
        'UPDATE bookings SET status = ? WHERE id = ?',
        [status, bookingId],
        function(err) {
          if (err) {
            return res.status(500).json({ error: 'Durum güncelleme başarısız' });
          }

          res.json({
            success: true,
            message: 'Rezervasyon durumu güncellendi'
          });
        }
      );
    }
  );
});

// Tedarikçi dashboard istatistikleri
app.get('/api/agents/stats', authenticateAgent, (req, res) => {
  const agentId = req.agent.id;

  // Paralel sorgular için Promise.all kullan
  const queries = [
    // Aktif deneyim sayısı
    new Promise((resolve, reject) => {
      db.get(
        'SELECT COUNT(*) as count FROM experiences WHERE agent_id = ? AND status = "active"',
        [agentId],
        (err, result) => err ? reject(err) : resolve(result.count)
      );
    }),

    // Bu ay rezervasyon sayısı
    new Promise((resolve, reject) => {
      db.get(
        `SELECT COUNT(*) as count FROM bookings b
         JOIN experiences e ON b.experience_id = e.id
         WHERE e.agent_id = ? AND b.created_at >= date('now', 'start of month')`,
        [agentId],
        (err, result) => err ? reject(err) : resolve(result.count)
      );
    }),

    // Bu ay kazanç
    new Promise((resolve, reject) => {
      db.get(
        `SELECT SUM(b.total_price * 0.85) as earnings FROM bookings b
         JOIN experiences e ON b.experience_id = e.id
         WHERE e.agent_id = ? AND b.created_at >= date('now', 'start of month')
         AND b.status IN ('confirmed', 'completed')`,
        [agentId],
        (err, result) => err ? reject(err) : resolve(result.earnings || 0)
      );
    }),

    // Ortalama puan (şimdilik sabit)
    Promise.resolve(4.8)
  ];

  Promise.all(queries)
    .then(([activeProducts, monthlyBookings, monthlyEarnings, averageRating]) => {
      res.json({
        activeProducts,
        monthlyBookings,
        monthlyEarnings: parseFloat(monthlyEarnings).toFixed(2),
        averageRating
      });
    })
    .catch(err => {
      console.error('Stats query error:', err);
      res.status(500).json({ error: 'İstatistik yükleme hatası' });
    });
});

// Tedarikçi kimlik doğrulama middleware
function authenticateAgent(req, res, next) {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: 'Erişim token\'ı gerekli' });
  }

  jwt.verify(token, JWT_SECRET, (err, decoded) => {
    if (err) {
      return res.status(403).json({ error: 'Geçersiz token' });
    }

    if (decoded.type !== 'agent') {
      return res.status(403).json({ error: 'Tedarikçi yetkisi gerekli' });
    }

    req.agent = decoded;
    next();
  });
}

// Agents tablosunu oluştur
db.serialize(() => {
  // Tedarikçiler tablosu
  db.run(`CREATE TABLE IF NOT EXISTS agents (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL,
    name TEXT NOT NULL,
    phone TEXT,
    company TEXT,
    address TEXT,
    status TEXT DEFAULT 'active',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);

  // Experiences tablosuna agent_id ve ek alanlar ekle
  db.run(`ALTER TABLE experiences ADD COLUMN agent_id INTEGER`);
  db.run(`ALTER TABLE experiences ADD COLUMN capacity INTEGER DEFAULT 10`);
  db.run(`ALTER TABLE experiences ADD COLUMN quota INTEGER DEFAULT 100`);
  db.run(`ALTER TABLE experiences ADD COLUMN available_quota INTEGER DEFAULT 100`);
  db.run(`ALTER TABLE experiences ADD COLUMN highlights TEXT`);
  db.run(`ALTER TABLE experiences ADD COLUMN tour_program TEXT`);
  db.run(`ALTER TABLE experiences ADD COLUMN included_services TEXT`);
  db.run(`ALTER TABLE experiences ADD COLUMN excluded_services TEXT`);
  db.run(`ALTER TABLE experiences ADD COLUMN cancellation_policy TEXT`);
  db.run(`ALTER TABLE experiences ADD COLUMN weather_policy TEXT`);
  db.run(`ALTER TABLE experiences ADD COLUMN safety_equipment TEXT`);
  db.run(`ALTER TABLE experiences ADD COLUMN contact_phone TEXT`);
  db.run(`ALTER TABLE experiences ADD COLUMN emergency_phone TEXT`);
  db.run(`ALTER TABLE experiences ADD COLUMN status TEXT DEFAULT 'active'`);
});