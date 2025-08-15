const API_BASE = 'http://localhost:3001/api';

const getAuthHeaders = () => {
  const token = localStorage.getItem('token');
  return {
    'Content-Type': 'application/json',
    'Authorization': token ? `Bearer ${token}` : '',
  };
};

export const api = {
  // Auth
  login: async (credentials: { username: string; password: string }) => {
    const response = await fetch(`${API_BASE}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(credentials),
    });
    return response.json();
  },

  // Owners
  getOwners: async () => {
    const response = await fetch(`${API_BASE}/owners`, {
      headers: getAuthHeaders(),
    });
    return response.json();
  },
  createOwner: async (owner: any) => {
    const response = await fetch(`${API_BASE}/owners`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(owner),
    });
    return response.json();
  },

  // Tenants
  getTenants: async () => {
    const response = await fetch(`${API_BASE}/tenants`, {
      headers: getAuthHeaders(),
    });
    return response.json();
  },
  createTenant: async (tenant: any) => {
    const response = await fetch(`${API_BASE}/tenants`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(tenant),
    });
    return response.json();
  },

  // Properties
  getProperties: async () => {
    const response = await fetch(`${API_BASE}/properties`, {
      headers: getAuthHeaders(),
    });
    return response.json();
  },
  createProperty: async (property: any) => {
    const response = await fetch(`${API_BASE}/properties`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(property),
    });
    return response.json();
  },

  // Units
  getUnits: async () => {
    const response = await fetch(`${API_BASE}/units`, {
      headers: getAuthHeaders(),
    });
    return response.json();
  },

  // Leases
  getLeases: async () => {
    const response = await fetch(`${API_BASE}/leases`, {
      headers: getAuthHeaders(),
    });
    return response.json();
  },
  createLease: async (lease: any) => {
    const response = await fetch(`${API_BASE}/leases`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(lease),
    });
    return response.json();
  },
};