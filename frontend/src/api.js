const API_BASE = '/api';

function getToken() {
  return localStorage.getItem('access') || '';
}

async function request(path, opts = {}) {
  const headers = opts.headers || {};
  const auth = getToken();
  if (!(opts.body instanceof FormData)) headers['Content-Type'] = 'application/json';
  if (auth) headers['Authorization'] = `Bearer ${auth}`;
  const res = await fetch(`${API_BASE}${path}`, { ...opts, headers });
  if (!res.ok) throw new Error((await res.json()).detail || 'Request failed');
  return res.json();
}

export const api = {
  // auth
  async login(username, password) {
    const data = await request('/auth/login/', {
      method: 'POST',
      body: JSON.stringify({ username, password })
    });
    localStorage.setItem('access', data.access);
    localStorage.setItem('refresh', data.refresh);
    return data;
  },
  async signup({ username, email, password }) {
    return request('/auth/signup/', { method:'POST', body: JSON.stringify({ username, email, password }) });
  },
  // products
  async listProducts(q, page=1) {
    const query = new URLSearchParams();
    if (q) query.set('q', q);
    query.set('page', page);
    return request(`/products/?${query.toString()}`);
  },
  async productDetail(id) {
    return request(`/products/${id}/`);
  },
  // cart
  async getCart() {
    return request('/cart/');
  },
  async addToCart(product_id, quantity=1) {
    return request('/cart/add/', { method: 'POST', body: JSON.stringify({ product_id, quantity }) });
  },
  async updateQty(item_id, quantity) {
    return request('/cart/update-qty/', { method:'POST', body: JSON.stringify({ item_id, quantity }) });
  },
  async clearCart() {
    return request('/cart/clear/', { method:'POST' });
  }
};
