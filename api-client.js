// LocalExp API Client - Vercel Ready
class LocalExpAPI {
  constructor() {
    // Vercel deployment için dinamik base URL
    this.baseURL = typeof window !== 'undefined' 
      ? `${window.location.origin}/api`
      : 'http://localhost:3000/api';
    this.token = typeof localStorage !== 'undefined' 
      ? localStorage.getItem('localexp_token') 
      : null;
  }

  // Auth headers
  getHeaders() {
    const headers = {
      'Content-Type': 'application/json'
    };
    
    if (this.token) {
      headers['Authorization'] = `Bearer ${this.token}`;
    }
    
    return headers;
  }

  // Generic request method
  async request(endpoint, options = {}) {
    try {
      const response = await fetch(`${this.baseURL}${endpoint}`, {
        headers: this.getHeaders(),
        ...options
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'API request failed');
      }

      return data;
    } catch (error) {
      console.error('API Error:', error);
      throw error;
    }
  }

  // Auth methods
  async register(userData) {
    const response = await this.request('/auth/register', {
      method: 'POST',
      body: JSON.stringify(userData)
    });
    
    if (response.token) {
      this.token = response.token;
      localStorage.setItem('localexp_token', response.token);
      localStorage.setItem('localexp_user', JSON.stringify(response.user));
    }
    
    return response;
  }

  async login(email, password) {
    const response = await this.request('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password })
    });
    
    if (response.token) {
      this.token = response.token;
      localStorage.setItem('localexp_token', response.token);
      localStorage.setItem('localexp_user', JSON.stringify(response.user));
    }
    
    return response;
  }

  async logout() {
    this.token = null;
    localStorage.removeItem('localexp_token');
    localStorage.removeItem('localexp_user');
    localStorage.removeItem('searchHistory');
    localStorage.removeItem('currentBooking');
    localStorage.removeItem('cartItems');
  }

  getCurrentUser() {
    const userData = localStorage.getItem('localexp_user');
    return userData ? JSON.parse(userData) : null;
  }

  isAuthenticated() {
    return !!this.token && !!this.getCurrentUser();
  }

  // Experiences methods
  async getExperiences(params = {}) {
    const queryString = new URLSearchParams(params).toString();
    const endpoint = queryString ? `/experiences?${queryString}` : '/experiences';
    
    try {
      return await this.request(endpoint);
    } catch (error) {
      console.warn('API call failed, using fallback data:', error);
      return this.getFallbackExperiences(params);
    }
  }

  async getExperience(id) {
    try {
      return await this.request(`/experiences/${id}`);
    } catch (error) {
      console.warn('API call failed, using fallback data:', error);
      return this.getFallbackExperience(id);
    }
  }

  // Cart methods
  async addToCart(experienceId, quantity = 1) {
    try {
      return await this.request('/cart/add', {
        method: 'POST',
        body: JSON.stringify({ experienceId, quantity })
      });
    } catch (error) {
      console.warn('API call failed, using localStorage cart:', error);
      return this.addToLocalCart(experienceId, quantity);
    }
  }

  async getCart() {
    try {
      return await this.request('/cart');
    } catch (error) {
      console.warn('API call failed, using localStorage cart:', error);
      return this.getLocalCart();
    }
  }

  async removeFromCart(itemId) {
    try {
      return await this.request(`/cart/${itemId}`, {
        method: 'DELETE'
      });
    } catch (error) {
      console.warn('API call failed, using localStorage cart:', error);
      return this.removeFromLocalCart(itemId);
    }
  }

  // Booking methods
  async createBooking(bookingData) {
    try {
      return await this.request('/bookings', {
        method: 'POST',
        body: JSON.stringify(bookingData)
      });
    } catch (error) {
      console.warn('API call failed, creating local booking:', error);
      return this.createLocalBooking(bookingData);
    }
  }

  async getBookings() {
    try {
      return await this.request('/bookings');
    } catch (error) {
      console.warn('API call failed, using localStorage bookings:', error);
      return this.getLocalBookings();
    }
  }

  // Fallback methods for offline functionality
  getFallbackExperiences(params = {}) {
    const experiences = [
      {
        id: 1,
        title: 'Kapadokya Sıcak Hava Balonu Turu',
        description: 'Kapadokya\'nın büyüleyici manzarasını sıcak hava balonuyla keşfedin. Gün doğumunda başlayan bu eşsiz deneyim, peri bacalarını ve vadileri kuş bakışı görme fırsatı sunar.',
        short_description: 'Kapadokya\'da unutulmaz balon turu deneyimi',
        price: 299.99,
        location: 'Kapadokya, Nevşehir',
        category: 'Macera',
        image_url: '/images/kapadokya-balon.jpg',
        rating: 4.8,
        review_count: 1247,
        duration: '3 saat'
      },
      {
        id: 2,
        title: 'İstanbul Boğaz Turu',
        description: 'İstanbul Boğazı\'nın eşsiz güzelliklerini tekne ile keşfedin. Avrupa ve Asya kıtalarını ayıran bu tarihi su yolunda, Dolmabahçe Sarayı, Beylerbeyi Sarayı ve Boğaz köprülerini görün.',
        short_description: 'İstanbul Boğazı\'nda tekne turu',
        price: 89.99,
        location: 'İstanbul',
        category: 'Tekne Turu',
        image_url: '/images/istanbul-bogaz.jpg',
        rating: 4.6,
        review_count: 892,
        duration: '2 saat'
      },
      {
        id: 3,
        title: 'Efes Antik Kenti Rehberli Tur',
        description: 'Dünyanın en iyi korunmuş antik kentlerinden biri olan Efes\'i keşfedin. Celsus Kütüphanesi, Büyük Tiyatro ve Artemis Tapınağı kalıntılarını uzman rehber eşliğinde gezin.',
        short_description: 'Efes Antik Kenti rehberli gezisi',
        price: 149.99,
        location: 'Selçuk, İzmir',
        category: 'Kültür',
        image_url: '/images/efes-antik.jpg',
        rating: 4.7,
        review_count: 654,
        duration: '4 saat'
      }
    ];

    // Apply filters
    let filtered = experiences;
    
    if (params.search) {
      const searchTerm = params.search.toLowerCase();
      filtered = filtered.filter(exp => 
        exp.title.toLowerCase().includes(searchTerm) ||
        exp.description.toLowerCase().includes(searchTerm) ||
        exp.location.toLowerCase().includes(searchTerm)
      );
    }
    
    if (params.category) {
      filtered = filtered.filter(exp => 
        exp.category.toLowerCase() === params.category.toLowerCase()
      );
    }
    
    if (params.sort) {
      switch (params.sort) {
        case 'popular':
          filtered.sort((a, b) => b.review_count - a.review_count);
          break;
        case 'newest':
          filtered.sort((a, b) => b.id - a.id);
          break;
        case 'price_low':
          filtered.sort((a, b) => a.price - b.price);
          break;
        case 'price_high':
          filtered.sort((a, b) => b.price - a.price);
          break;
      }
    }
    
    return filtered;
  }

  getFallbackExperience(id) {
    const experiences = this.getFallbackExperiences();
    return experiences.find(exp => exp.id == id) || null;
  }

  // Local storage cart methods
  addToLocalCart(experienceId, quantity) {
    const cart = this.getLocalCart();
    const existingItem = cart.find(item => item.experienceId == experienceId);
    
    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      cart.push({
        id: Date.now(),
        experienceId: parseInt(experienceId),
        quantity,
        added_at: new Date().toISOString()
      });
    }
    
    localStorage.setItem('cartItems', JSON.stringify(cart));
    return { success: true, cart };
  }

  getLocalCart() {
    const cartItems = JSON.parse(localStorage.getItem('cartItems') || '[]');
    const experiences = this.getFallbackExperiences();
    
    return cartItems.map(item => {
      const experience = experiences.find(exp => exp.id === item.experienceId);
      return {
        ...item,
        experience
      };
    }).filter(item => item.experience);
  }

  removeFromLocalCart(itemId) {
    const cart = JSON.parse(localStorage.getItem('cartItems') || '[]');
    const filtered = cart.filter(item => item.id != itemId);
    localStorage.setItem('cartItems', JSON.stringify(filtered));
    return { success: true };
  }

  // Local booking methods
  createLocalBooking(bookingData) {
    const booking = {
      id: Date.now(),
      ...bookingData,
      status: 'confirmed',
      created_at: new Date().toISOString(),
      booking_reference: `LXP${Date.now().toString().slice(-6)}`
    };
    
    const bookings = this.getLocalBookings();
    bookings.push(booking);
    localStorage.setItem('localBookings', JSON.stringify(bookings));
    
    return { success: true, booking };
  }

  getLocalBookings() {
    return JSON.parse(localStorage.getItem('localBookings') || '[]');
  }

  // Health check
  async healthCheck() {
    try {
      const response = await fetch(`${this.baseURL}/health`);
      return response.ok;
    } catch (error) {
      return false;
    }
  }
}

// Global API instance
const api = new LocalExpAPI();

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
  module.exports = LocalExpAPI;
}