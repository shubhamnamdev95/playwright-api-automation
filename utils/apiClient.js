class ApiClient {
  constructor(request) {
    this.request = request;

    this.defaultHeaders = {
      "User-Agent":
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
      "Accept": "application/json",
      "Accept-Language": "en-US,en;q=0.9",
      "Connection": "keep-alive"
    };
  }

  get(path, options = {}) {
    return this.request.get(path, {
      headers: { ...this.defaultHeaders, ...(options.headers || {}) }
    });
  }

  post(path, data = {}, options = {}) {
    return this.request.post(path, {
      data,
      headers: { ...this.defaultHeaders, ...(options.headers || {}) }
    });
  }

  put(path, data = {}, options = {}) {
    return this.request.put(path, {
      data,
      headers: { ...this.defaultHeaders, ...(options.headers || {}) }
    });
  }

  delete(path, options = {}) {
    return this.request.delete(path, {
      headers: { ...this.defaultHeaders, ...(options.headers || {}) }
    });
  }
}

module.exports = { ApiClient };
