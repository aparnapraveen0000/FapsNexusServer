// src/services/api.js - WITH LED PRODUCT SERVICE
import axios from 'axios';

// Your .NET API base URL
const API_BASE_URL = 'https://localhost:7221/api';

// Create axios instance with default config
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: false,
  timeout: 30000,
});

// ============================================
// REQUEST INTERCEPTOR - Add JWT token
// ============================================
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
      console.log('🔑 Token attached to request');
    } else {
      console.warn('⚠️ No token found in localStorage');
    }
    console.log('🚀 API Request:', config.method.toUpperCase(), config.url);
    return config;
  },
  (error) => {
    console.error('❌ Request error:', error);
    return Promise.reject(error);
  }
);

// ============================================
// RESPONSE INTERCEPTOR - Handle errors globally
// ============================================
api.interceptors.response.use(
  (response) => {
    console.log('✅ API Response:', response.config.url, response.status);
    return response;
  },
  (error) => {
    console.error('❌ API Error:', error.config?.url, error.message);
    
    if (error.response) {
      console.error('📛 Error details:', error.response.status, error.response.data);
      
      // Handle 401 Unauthorized - but DON'T auto-redirect
      if (error.response.status === 401) {
        console.error('🚫 Unauthorized - Token may be invalid or expired');
        // Let the component handle the redirect instead
      }
    }
    
    return Promise.reject(error);
  }
);

// ============================================
// AUTH API
// ============================================
export const authAPI = {
  login: (username, password) => {
    console.log('🔐 Attempting login...');
    return api.post('/Auth/login', {
      username,
      password,
      lastActivity: 0,
      locationmapid: "string"
    });
  },
  
  logout: () => {
    console.log('👋 Logging out...');
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    window.location.href = '/';
  },
  
  getCurrentUser: () => {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  },
  
  isAuthenticated: () => {
    const hasToken = !!localStorage.getItem('token');
    console.log('🔍 Is authenticated:', hasToken);
    return hasToken;
  }
};

// ============================================
// CARD PRODUCT SERVICE
// ============================================
export const cardProductService = {
  // Get all card products
  getCardProducts: async () => {
    try {
      // Check if user is logged in
      if (!authAPI.isAuthenticated()) {
        throw new Error('Not authenticated. Please login first.');
      }

      console.log('🔍 Fetching card products...');
      const response = await api.post('/GetCardProducts', {});
      console.log('📦 Card products response:', response.data);
      
      // Handle different response structures
      if (response.data.data) {
        return response.data.data;
      } else if (Array.isArray(response.data)) {
        return response.data;
      } else {
        return [];
      }
    } catch (error) {
      console.error('❌ Error fetching card products:', error);
      
      if (error.code === 'ERR_NETWORK' || error.message.includes('Network Error')) {
        throw new Error('Cannot connect to API. Make sure your .NET API is running on https://localhost:7221');
      } else if (error.response?.status === 401) {
        throw new Error('Unauthorized. Please login again.');
      } else if (error.response?.status === 404) {
        throw new Error('API endpoint not found. Check if CardProductController exists.');
      } else if (error.response?.status === 500) {
        throw new Error(`Server error: ${error.response?.data?.detail || error.message}`);
      }
      
      throw error;
    }
  },

  // Get card product by ID
  getCardProductById: async (id) => {
    try {
      console.log('🔍 Fetching card product by ID:', id);
      const response = await api.post('/GetCardProductById', { Id: id });
      return response.data.data || response.data;
    } catch (error) {
      console.error('❌ Error fetching card product by ID:', error);
      throw error;
    }
  },

  // Add new card product
  addCardProduct: async (productData) => {
    try {
      console.log('➕ Adding card product:', productData);
      
      const payload = {
        ProductName: productData.productname || productData.ProductName,
        Category: "Card Product",
        PType: productData.ptype || productData.PType || "New Card",
        Rate: productData.rate || productData.Rate || 0,
        Tax: productData.tax || productData.Tax || 0,
        Status: productData.status || productData.Status || "1",
        Sequence: productData.sequence || productData.Sequence || 0,
        Bonus: productData.bonus || productData.Bonus || 0,
        Duration: productData.duration || productData.Duration || 0,
        CashBalance: productData.cashbalance || productData.CashBalance || productData.rate || 0,
        TimebandType: productData.timebandtype || productData.TimebandType || "Flexible",
        TaxType: productData.taxtype || productData.TaxType || "Included",
        GateIp: productData.gateip || productData.GateIp || "",
        DepositAmount: productData.depositamount || productData.DepositAmount || 0,
        Kot: productData.kot || productData.Kot || 0,
        FavoriteFlag: productData.favoriteflag || productData.FavoriteFlag || 0,
        CustomerCard: productData.customercard || productData.CustomerCard || 0,
        Kiosk: productData.kiosk || productData.Kiosk || 0,
        RegMan: productData.regman || productData.RegMan || 0,
        TypeGate: productData.typegate || productData.TypeGate || "",
        GateValue: productData.gatevalue || productData.GateValue || "",
        CommonFlag: productData.commonflag || productData.CommonFlag || 0,
        Expiry: productData.expiry || productData.Expiry || 0,
        EnableLed: productData.enableled || productData.EnableLed || 0,
        Green: productData.green || productData.Green || 0,
        Blue: productData.blue || productData.Blue || 0,
        Red: productData.red || productData.Red || 0,
        LocationId: productData.locationid || productData.LocationId || 1
      };

      const response = await api.post('/AddCardProduct', payload);
      console.log('✅ Card product added:', response.data);
      return response.data;
    } catch (error) {
      console.error('❌ Error adding card product:', error);
      throw error;
    }
  },

  // Update card product
  updateCardProduct: async (productData) => {
    try {
      console.log('🔄 Updating card product:', productData);
      const response = await api.post('/UpdateCardProduct', productData);
      console.log('✅ Card product updated:', response.data);
      return response.data;
    } catch (error) {
      console.error('❌ Error updating card product:', error);
      throw error;
    }
  },

  // Delete card product (soft delete)
  deleteCardProduct: async (id) => {
    try {
      console.log('🗑️ Deleting card product:', id);
      const response = await api.post('/DeleteCardProduct', { Id: id });
      console.log('✅ Card product deleted:', response.data);
      return response.data;
    } catch (error) {
      console.error('❌ Error deleting card product:', error);
      throw error;
    }
  }
};

// ============================================
// TIME PRODUCT SERVICE
// ============================================
export const timeProductService = {
  // Get all time products
  getTimeProducts: async () => {
    try {
      if (!authAPI.isAuthenticated()) {
        throw new Error('Not authenticated. Please login first.');
      }

      console.log('⏰ Fetching time products...');
      const response = await api.post('/GetTimeProducts', {}, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
          Accept: 'application/json',
        }
      });

      console.log('📦 Time products response:', response.data);

      // Normalize and return data safely
      if (response.data.data) {
        return response.data.data;
      } else if (Array.isArray(response.data)) {
        return response.data;
      } else {
        return [];
      }
    } catch (error) {
      console.error('❌ Error fetching time products:', error);

      if (error.code === 'ERR_NETWORK' || error.message.includes('Network Error')) {
        throw new Error('Cannot connect to API. Make sure your .NET API is running on https://localhost:7221');
      } else if (error.response?.status === 401) {
        throw new Error('Unauthorized. Please login again.');
      } else if (error.response?.status === 404) {
        throw new Error('API endpoint not found. Check if GetTimeProducts exists.');
      } else if (error.response?.status === 500) {
        throw new Error(`Server error: ${error.response?.data?.detail || error.message}`);
      }

      throw error;
    }
  },

  // Get time product by ID
  getTimeProductById: async (id) => {
    try {
      console.log('⏰ Fetching time product by ID:', id);
      const response = await api.post('/GetTimeProductById', { Id: id });
      return response.data.data || response.data;
    } catch (error) {
      console.error('❌ Error fetching time product by ID:', error);
      throw error;
    }
  },

  // Add new time product
  addTimeProduct: async (productData) => {
    try {
      console.log('➕ Adding time product:', productData);
      
      const payload = {
        ProductName: productData.productname || productData.ProductName,
        Category: "TimeBand Categoryyy",
        PType: productData.ptype || productData.PType || "Time",
        Rate: productData.rate || productData.Rate || 0,
        Tax: productData.tax || productData.Tax || 0,
        Status: productData.status || productData.Status || "1",
        Sequence: productData.sequence || productData.Sequence || 0,
        Bonus: productData.bonus || productData.Bonus || 0,
        Duration: productData.duration || productData.Duration || 0,
        CashBalance: productData.cashbalance || productData.CashBalance || 0,
        TimebandType: productData.timebandtype || productData.TimebandType || "Flexible",
        TaxType: productData.taxtype || productData.TaxType || "Included",
        GateIp: productData.gateip || productData.GateIp || "",
        DepositAmount: productData.depositamount || productData.DepositAmount || 0,
        Kot: productData.kot || productData.Kot || 0,
        FavoriteFlag: productData.favoriteflag || productData.FavoriteFlag || 0,
        CustomerCard: productData.customercard || productData.CustomerCard || 0,
        Kiosk: productData.kiosk || productData.Kiosk || 0,
        RegMan: productData.regman || productData.RegMan || 0,
        TypeGate: productData.typegate || productData.TypeGate || "",
        GateValue: productData.gatevalue || productData.GateValue || "",
        CommonFlag: productData.commonflag || productData.CommonFlag || 0,
        Expiry: productData.expiry || productData.Expiry || 0,
        EnableLed: productData.enableled || productData.EnableLed || 0,
        Green: productData.green || productData.Green || 0,
        Blue: productData.blue || productData.Blue || 0,
        Red: productData.red || productData.Red || 0,
        Membership: productData.membership || productData.Membership || "",
        CardValidity: productData.cardvalidity || productData.CardValidity || 0,
        CardExpiryDate: productData.cardexpirydate || productData.CardExpiryDate || null,
        VipCard: productData.vipcard || productData.VipCard || 0,
        PosCounter: productData.poscounter || productData.PosCounter || "",
        TaxCategory: productData.taxcategory || productData.TaxCategory || "",
        TaxPercent: productData.taxpercent || productData.TaxPercent || 0,
        PriceNoTax: productData.pricenotax || productData.PriceNoTax || 0,
        DisplayInPos: productData.displayinpos || productData.DisplayInPos || "1",
        FaceValue: productData.facevalue || productData.FaceValue || 0,
        SellingPrice: productData.sellingprice || productData.SellingPrice || 0,
        CardQuantity: productData.cardquantity || productData.CardQuantity || 0,
        AccessProfile: productData.accessprofile || productData.AccessProfile || ""
      };

      const response = await api.post('/AddTimeProduct', payload);
      console.log('✅ Time product added:', response.data);
      return response.data;
    } catch (error) {
      console.error('❌ Error adding time product:', error);
      throw error;
    }
  },

  // Update time product
  updateTimeProduct: async (productData) => {
    try {
      console.log('🔄 Updating time product:', productData);
      const response = await api.post('/UpdateTimeProduct', productData);
      console.log('✅ Time product updated:', response.data);
      return response.data;
    } catch (error) {
      console.error('❌ Error updating time product:', error);
      throw error;
    }
  },

  // Delete time product (soft delete)
  deleteTimeProduct: async (id) => {
    try {
      console.log('🗑️ Deleting time product:', id);
      const response = await api.post('/DeleteTimeProduct', { Id: id });
      console.log('✅ Time product deleted:', response.data);
      return response.data;
    } catch (error) {
      console.error('❌ Error deleting time product:', error);
      throw error;
    }
  }
};

// ============================================
// LED PRODUCT SERVICE
// ============================================
export const ledProductService = {
  // Get all LED products
  getLedProducts: async () => {
    try {
      if (!authAPI.isAuthenticated()) {
        throw new Error('Not authenticated. Please login first.');
      }

      console.log('💡 Fetching LED products...');
      const response = await api.post('/GetLedProducts', {}, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
          Accept: 'application/json',
        }
      });

      console.log('📦 LED products response:', response.data);

      // Normalize and return data safely
      if (response.data.data) {
        return response.data.data;
      } else if (Array.isArray(response.data)) {
        return response.data;
      } else {
        return [];
      }
    } catch (error) {
      console.error('❌ Error fetching LED products:', error);

      if (error.code === 'ERR_NETWORK' || error.message.includes('Network Error')) {
        throw new Error('Cannot connect to API. Make sure your .NET API is running on https://localhost:7221');
      } else if (error.response?.status === 401) {
        throw new Error('Unauthorized. Please login again.');
      } else if (error.response?.status === 404) {
        throw new Error('API endpoint not found. Check if GetLedProducts exists.');
      } else if (error.response?.status === 500) {
        throw new Error(`Server error: ${error.response?.data?.detail || error.message}`);
      }

      throw error;
    }
  },

  // Get LED product by ID
  getLedProductById: async (id) => {
    try {
      console.log('💡 Fetching LED product by ID:', id);
      const response = await api.post('/GetLedProductById', { Id: id });
      return response.data.data || response.data;
    } catch (error) {
      console.error('❌ Error fetching LED product by ID:', error);
      throw error;
    }
  },

  // Add new LED product
  addLedProduct: async (productData) => {
    try {
      console.log('➕ Adding LED product:', productData);
      
      const payload = {
        ProductName: productData.productname || productData.ProductName,
        Category: "LED Products",
        PType: productData.ptype || productData.PType || "Product",
        Rate: productData.rate || productData.Rate || 0,
        Tax: productData.tax || productData.Tax || 0,
        Status: productData.status || productData.Status || "1",
        Sequence: productData.sequence || productData.Sequence || 0,
        Bonus: productData.bonus || productData.Bonus || 0,
        Duration: productData.duration || productData.Duration || 0,
        CashBalance: productData.cashbalance || productData.CashBalance || 0,
        TimebandType: productData.timebandtype || productData.TimebandType || "Flexible",
        TaxType: productData.taxtype || productData.TaxType || "Included",
        GateIp: productData.gateip || productData.GateIp || "",
        DepositAmount: productData.depositamount || productData.DepositAmount || 0,
        Kot: productData.kot || productData.Kot || 0,
        FavoriteFlag: productData.favoriteflag || productData.FavoriteFlag || 0,
        CustomerCard: productData.customercard || productData.CustomerCard || 0,
        Kiosk: productData.kiosk || productData.Kiosk || 0,
        RegMan: productData.regman || productData.RegMan || 0,
        TypeGate: productData.typegate || productData.TypeGate || "",
        GateValue: productData.gatevalue || productData.GateValue || "",
        CommonFlag: productData.commonflag || productData.CommonFlag || 0,
        Expiry: productData.expiry || productData.Expiry || 0,
        EnableLed: productData.enableled || productData.EnableLed || 0,
        Green: productData.green || productData.Green || 0,
        Blue: productData.blue || productData.Blue || 0,
        Red: productData.red || productData.Red || 0,
        Membership: productData.membership || productData.Membership || "",
        CardValidity: productData.cardvalidity || productData.CardValidity || 0,
        CardExpiryDate: productData.cardexpirydate || productData.CardExpiryDate || null,
        VipCard: productData.vipcard || productData.VipCard || 0,
        PosCounter: productData.poscounter || productData.PosCounter || "",
        TaxCategory: productData.taxcategory || productData.TaxCategory || "",
        TaxPercent: productData.taxpercent || productData.TaxPercent || 0,
        PriceNoTax: productData.pricenotax || productData.PriceNoTax || 0,
        DisplayInPos: productData.displayinpos || productData.DisplayInPos || "1",
        FaceValue: productData.facevalue || productData.FaceValue || 0,
        SellingPrice: productData.sellingprice || productData.SellingPrice || 0,
        CardQuantity: productData.cardquantity || productData.CardQuantity || 0,
        AccessProfile: productData.accessprofile || productData.AccessProfile || ""
      };

      const response = await api.post('/AddLedProduct', payload);
      console.log('✅ LED product added:', response.data);
      return response.data;
    } catch (error) {
      console.error('❌ Error adding LED product:', error);
      throw error;
    }
  },

  // Update LED product
  updateLedProduct: async (productData) => {
    try {
      console.log('🔄 Updating LED product:', productData);
      const response = await api.post('/UpdateLedProduct', productData);
      console.log('✅ LED product updated:', response.data);
      return response.data;
    } catch (error) {
      console.error('❌ Error updating LED product:', error);
      throw error;
    }
  },

  // Delete LED product (soft delete)
  deleteLedProduct: async (id) => {
    try {
      console.log('🗑️ Deleting LED product:', id);
      const response = await api.post('/DeleteLedProduct', { Id: id });
      console.log('✅ LED product deleted:', response.data);
      return response.data;
    } catch (error) {
      console.error('❌ Error deleting LED product:', error);
      throw error;
    }
  }
};

// ============================================
// LOCATION SERVICE
// ============================================
export const locationService = {
  // Get all locations (existing method - keeping for backward compatibility)
  getLocations: async () => {
    try {
      const response = await api.post('/GetLocations', {});
      return response.data.data || response.data;
    } catch (error) {
      console.error('❌ Error fetching locations:', error);
      throw error;
    }
  },

  // Get all locations (new REST-style endpoint)
  getAllLocations: async () => {
    try {
      console.log('🔍 Fetching all locations...');
      const response = await api.get('/Location/all');
      console.log('📦 Locations response:', response.data);
      return response.data.data || response.data;
    } catch (error) {
      console.error('❌ Error fetching all locations:', error);
      throw error;
    }
  },
  
  // Get single location by ID
  getLocationById: async (locationId) => {
    try {
      console.log('🔍 Fetching location by ID:', locationId);
      const response = await api.get(`/Location/details/${locationId}`);
      console.log('📦 Location details:', response.data);
      return response.data.data || response.data;
    } catch (error) {
      console.error('❌ Error fetching location by ID:', error);
      throw error;
    }
  },
  
  // Update location
  updateLocation: async (locationData) => {
    try {
      console.log('🔄 Updating location:', locationData);
      const response = await api.put('/Location/update', locationData);
      console.log('✅ Location updated:', response.data);
      return response.data;
    } catch (error) {
      console.error('❌ Error updating location:', error);
      throw error;
    }
  }
};

export const locationAPI = locationService;


// ============================================
// COMBO PRODUCT SERVICE
// ============================================
export const comboProductService = {
  // Get all combo products
  getComboProducts: async () => {
    try {
      if (!authAPI.isAuthenticated()) {
        throw new Error('Not authenticated. Please login first.');
      }

      console.log('🎁 Fetching combo products...');
      const response = await api.post('/GetComboProducts', {}, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
          Accept: 'application/json',
        }
      });

      console.log('📦 Combo products response:', response.data);

      // Normalize and return data safely
      if (response.data.data) {
        return response.data.data;
      } else if (Array.isArray(response.data)) {
        return response.data;
      } else {
        return [];
      }
    } catch (error) {
      console.error('❌ Error fetching combo products:', error);

      if (error.code === 'ERR_NETWORK' || error.message.includes('Network Error')) {
        throw new Error('Cannot connect to API. Make sure your .NET API is running on https://localhost:7221');
      } else if (error.response?.status === 401) {
        throw new Error('Unauthorized. Please login again.');
      } else if (error.response?.status === 404) {
        throw new Error('API endpoint not found. Check if GetComboProducts exists.');
      } else if (error.response?.status === 500) {
        throw new Error(`Server error: ${error.response?.data?.detail || error.message}`);
      }

      throw error;
    }
  },

  // Get combo product by ID
  getComboProductById: async (id) => {
    try {
      console.log('🎁 Fetching combo product by ID:', id);
      const response = await api.post('/GetComboProductById', { Id: id });
      return response.data.data || response.data;
    } catch (error) {
      console.error('❌ Error fetching combo product by ID:', error);
      throw error;
    }
  },

  // Add new combo product
  addComboProduct: async (productData) => {
    try {
      console.log('➕ Adding combo product:', productData);
      
      const payload = {
        ProductName: productData.productname || productData.ProductName,
        Category: "Combo List",
        PType: productData.ptype || productData.PType || "Combo",
        Rate: productData.rate || productData.Rate || 0,
        Tax: productData.tax || productData.Tax || 0,
        Status: productData.status || productData.Status || "1",
        Sequence: productData.sequence || productData.Sequence || 0,
        Bonus: productData.bonus || productData.Bonus || 0,
        Duration: productData.duration || productData.Duration || 0,
        CashBalance: productData.cashbalance || productData.CashBalance || 0,
        TimebandType: productData.timebandtype || productData.TimebandType || "Flexible",
        TaxType: productData.taxtype || productData.TaxType || "Included",
        GateIp: productData.gateip || productData.GateIp || "",
        DepositAmount: productData.depositamount || productData.DepositAmount || 0,
        Kot: productData.kot || productData.Kot || 0,
        FavoriteFlag: productData.favoriteflag || productData.FavoriteFlag || 0,
        CustomerCard: productData.customercard || productData.CustomerCard || 0,
        Kiosk: productData.kiosk || productData.Kiosk || 0,
        RegMan: productData.regman || productData.RegMan || 0,
        TypeGate: productData.typegate || productData.TypeGate || "",
        GateValue: productData.gatevalue || productData.GateValue || "",
        CommonFlag: productData.commonflag || productData.CommonFlag || 0,
        Expiry: productData.expiry || productData.Expiry || 0,
        EnableLed: productData.enableled || productData.EnableLed || 0,
        Green: productData.green || productData.Green || 0,
        Blue: productData.blue || productData.Blue || 0,
        Red: productData.red || productData.Red || 0,
        Membership: productData.membership || productData.Membership || "",
        CardValidity: productData.cardvalidity || productData.CardValidity || 0,
        CardExpiryDate: productData.cardexpirydate || productData.CardExpiryDate || null,
        VipCard: productData.vipcard || productData.VipCard || 0,
        PosCounter: productData.poscounter || productData.PosCounter || "",
        TaxCategory: productData.taxcategory || productData.TaxCategory || "",
        TaxPercent: productData.taxpercent || productData.TaxPercent || 0,
        PriceNoTax: productData.pricenotax || productData.PriceNoTax || 0,
        DisplayInPos: productData.displayinpos || productData.DisplayInPos || "1",
        FaceValue: productData.facevalue || productData.FaceValue || 0,
        SellingPrice: productData.sellingprice || productData.SellingPrice || 0,
        CardQuantity: productData.cardquantity || productData.CardQuantity || 0,
        AccessProfile: productData.accessprofile || productData.AccessProfile || ""
      };

      const response = await api.post('/AddComboProduct', payload);
      console.log('✅ Combo product added:', response.data);
      return response.data;
    } catch (error) {
      console.error('❌ Error adding combo product:', error);
      throw error;
    }
  },

  // Update combo product
  updateComboProduct: async (productData) => {
    try {
      console.log('🔄 Updating combo product:', productData);
      const response = await api.post('/UpdateComboProduct', productData);
      console.log('✅ Combo product updated:', response.data);
      return response.data;
    } catch (error) {
      console.error('❌ Error updating combo product:', error);
      throw error;
    }
  },

  // Delete combo product (soft delete)
  deleteComboProduct: async (id) => {
    try {
      console.log('🗑️ Deleting combo product:', id);
      const response = await api.post('/DeleteComboProduct', { Id: id });
      console.log('✅ Combo product deleted:', response.data);
      return response.data;
    } catch (error) {
      console.error('❌ Error deleting combo product:', error);
      throw error;
    }
  }
};








// Export the main api instance for direct use if needed
export default api;