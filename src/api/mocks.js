const mocks = {
  get: (url) => {
    if (url === '/properties') {
      return Promise.resolve({
        data: [
          { id: 1, title: 'Modern Apartment', price: 1200, image: 'https://example.com/apartment.jpg' },
          { id: 2, title: 'Cozy House', price: 1500, image: 'https://example.com/house.jpg' },
        ],
      });
    }
    return Promise.reject(new Error('Not found'));
  },
  post: (url, data) => {
    if (url === '/properties') {
      return Promise.resolve({
        data: { ...data, id: Date.now() },
      });
    }
    return Promise.reject(new Error('Not found'));
  },
  put: (url, data) => {
    if (url.startsWith('/properties/')) {
      return Promise.resolve({
        data: { ...data, id: parseInt(url.split('/').pop()) },
      });
    }
    return Promise.reject(new Error('Not found'));
  },
  delete: (url) => {
    if (url.startsWith('/properties/')) {
      return Promise.resolve({
        data: { success: true },
      });
    }
    return Promise.reject(new Error('Not found'));
  },
};

export default mocks;
