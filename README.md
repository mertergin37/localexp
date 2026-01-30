# 🌟 LocalExp - Türkiye'nin En İyi Yerel Deneyim Platformu

LocalExp, Türkiye'deki yerel deneyimleri keşfetmek ve rezervasyon yapmak için geliştirilmiş modern bir web platformudur. GetYourGuide tarzında tasarlanmış, kullanıcı dostu arayüzü ile unutulmaz seyahat deneyimleri sunar.

## 🚀 Özellikler

### 👥 Kullanıcı Özellikleri
- **Deneyim Keşfi**: Kategorilere göre filtrelenmiş yerel deneyimler
- **Gelişmiş Arama**: Akıllı arama ve filtreleme sistemi
- **Rezervasyon Sistemi**: Kolay ve güvenli rezervasyon süreci
- **Çoklu Dil Desteği**: Türkçe, İngilizce, Almanca, Fransızca
- **Responsive Tasarım**: Tüm cihazlarda mükemmel görünüm
- **Sepet Sistemi**: Birden fazla deneyimi sepete ekleme
- **İstek Listesi**: Favori deneyimleri kaydetme

### 🏪 Tedarikçi Özellikleri
- **Tedarikçi Paneli**: Deneyim yönetimi ve rezervasyon takibi
- **Ürün Yükleme**: Kolay deneyim ekleme ve düzenleme
- **Rezervasyon Yönetimi**: Gelen rezervasyonları takip etme
- **Gelir Analizi**: Satış ve gelir raporları

### 🔧 Teknik Özellikler
- **Modern Frontend**: HTML5, CSS3, Vanilla JavaScript
- **RESTful API**: Node.js + Express backend
- **Veritabanı**: SQLite (production için PostgreSQL önerilir)
- **Güvenlik**: JWT authentication, bcrypt şifreleme
- **CORS Desteği**: Cross-origin resource sharing

## 📁 Proje Yapısı

```
LocalExp/
├── 📄 Frontend Sayfaları
│   ├── index.html              # Ana sayfa
│   ├── experiences.html        # Deneyimler listesi
│   ├── experience-detail.html  # Deneyim detayı
│   ├── booking-form.html       # Rezervasyon formu
│   ├── booking-confirmation.html # Ödeme sayfası
│   ├── booking-success.html    # Rezervasyon başarılı
│   ├── cart.html              # Sepet sayfası
│   ├── wishlist.html          # İstek listesi
│   └── supplier.html          # Tedarikçi sayfası
│
├── 🎨 Stil ve Tasarım
│   ├── styles.css             # Ana CSS dosyası
│   ├── Local.png              # Logo dosyası
│   └── TR.png                 # Arka plan görseli
│
├── 💻 JavaScript Modülleri
│   ├── api-client.js          # API istemci sınıfı
│   ├── customer-auth.js       # Kullanıcı kimlik doğrulama
│   ├── booking-system.js      # Rezervasyon sistemi
│   ├── payment-system.js      # Ödeme sistemi
│   ├── experiences-loader.js  # Deneyim yükleme
│   ├── language-switcher.js   # Dil değiştirme
│   ├── form-validator.js      # Form doğrulama
│   └── error-handler.js       # Hata yönetimi
│
├── 🔧 Backend
│   ├── server.js              # Ana sunucu dosyası
│   ├── package.json           # Bağımlılıklar
│   ├── .env                   # Çevre değişkenleri
│   └── localexp.db           # SQLite veritabanı
│
└── 🚀 Başlatma Scriptleri
    ├── start-production.bat   # Production başlatma
    ├── start.bat             # Geliştirme başlatma
    └── start.sh              # Linux/Mac başlatma
```

## 🛠️ Kurulum

### Gereksinimler
- Node.js (v14 veya üzeri)
- npm veya yarn
- Modern web tarayıcısı

### Adımlar

1. **Projeyi İndirin**
   ```bash
   git clone https://github.com/your-username/localexp.git
   cd localexp
   ```

2. **Bağımlılıkları Yükleyin**
   ```bash
   npm install
   ```

3. **Çevre Değişkenlerini Ayarlayın**
   ```bash
   cp .env.example .env
   # .env dosyasını düzenleyin
   ```

4. **Veritabanını Başlatın**
   ```bash
   npm run setup-db
   ```

## 🚀 Çalıştırma

### Production Modu
```bash
# Windows
start-production.bat

# Linux/Mac
./start.sh
```

### Geliştirme Modu
```bash
npm run dev
```

### Sadece Backend
```bash
npm start
```

## 🌐 API Endpoints

### Kimlik Doğrulama
- `POST /api/auth/register` - Kullanıcı kaydı
- `POST /api/auth/login` - Kullanıcı girişi
- `POST /api/auth/logout` - Kullanıcı çıkışı

### Deneyimler
- `GET /api/experiences` - Tüm deneyimler
- `GET /api/experiences/:id` - Deneyim detayı
- `POST /api/experiences` - Yeni deneyim (tedarikçi)
- `PUT /api/experiences/:id` - Deneyim güncelleme

### Rezervasyonlar
- `POST /api/bookings` - Yeni rezervasyon
- `GET /api/bookings` - Kullanıcı rezervasyonları
- `GET /api/bookings/:id` - Rezervasyon detayı

### Sepet
- `GET /api/cart` - Sepet içeriği
- `POST /api/cart` - Sepete ekleme
- `DELETE /api/cart/:id` - Sepetten çıkarma

## 🎨 Tasarım Sistemi

### Renkler
- **Ana Mavi**: #0066cc
- **Koyu Mavi**: #004499
- **Açık Mavi**: #f0f7ff
- **Gri**: #666666
- **Açık Gri**: #f8f9fa

### Tipografi
- **Ana Font**: Montserrat
- **Ağırlıklar**: 300, 400, 500, 600, 700, 800

### Bileşenler
- **Butonlar**: Yuvarlatılmış köşeler, hover efektleri
- **Kartlar**: Gölge efektleri, hover animasyonları
- **Modallar**: Overlay ile merkezi konumlandırma
- **Formlar**: Modern input tasarımı, doğrulama mesajları

## 🔒 Güvenlik

- **JWT Token**: Güvenli kimlik doğrulama
- **bcrypt**: Şifre hashleme
- **CORS**: Cross-origin güvenliği
- **Input Validation**: Form doğrulama
- **SQL Injection**: Parametreli sorgular

## 📱 Responsive Tasarım

- **Desktop**: 1200px+
- **Tablet**: 768px - 1199px
- **Mobile**: 320px - 767px

## 🌍 Çoklu Dil Desteği

- 🇹🇷 Türkçe (varsayılan)
- 🇺🇸 English
- 🇩🇪 Deutsch
- 🇫🇷 Français

## 🧪 Test

```bash
# API testleri
npm test

# Frontend testleri
# Tarayıcıda manuel test
```

## 📈 Production Deployment

### Vercel/Netlify (Frontend)
1. Repository'yi bağlayın
2. Build komutunu ayarlayın: `npm run build`
3. Publish directory: `./`

### Heroku/Railway (Backend)
1. `Procfile` oluşturun: `web: node server.js`
2. Environment variables ayarlayın
3. PostgreSQL addon ekleyin

### VPS/Dedicated Server
```bash
# PM2 ile production
npm install -g pm2
pm2 start server.js --name "localexp-api"
pm2 startup
pm2 save
```

## 🤝 Katkıda Bulunma

1. Fork yapın
2. Feature branch oluşturun (`git checkout -b feature/amazing-feature`)
3. Commit yapın (`git commit -m 'Add amazing feature'`)
4. Push yapın (`git push origin feature/amazing-feature`)
5. Pull Request açın

## 📄 Lisans

Bu proje MIT lisansı altında lisanslanmıştır. Detaylar için [LICENSE](LICENSE) dosyasına bakın.

## 👥 Ekip

- **Frontend Developer**: Modern web teknolojileri
- **Backend Developer**: Node.js API geliştirme
- **UI/UX Designer**: Kullanıcı deneyimi tasarımı
- **Product Manager**: Ürün stratejisi

## 📞 İletişim

- **Website**: https://localexp.com
- **Email**: info@localexp.com
- **Support**: support@localexp.com

## 🙏 Teşekkürler

- GetYourGuide'dan ilham alınan tasarım
- Montserrat font ailesi
- Açık kaynak topluluk katkıları

---

**LocalExp** - Türkiye'nin yerel deneyimlerini keşfedin! 🇹🇷✨