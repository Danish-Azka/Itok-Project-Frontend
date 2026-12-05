const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000'

// Endpoint ini tidak boleh memicu refresh token otomatis
const NO_REFRESH = ['/auth/refresh', '/auth/logout', '/admin/login', '/customer/login', '/capster/login', '/customer/register', '/capster/register']

async function request(path, { method = 'GET', body } = {}, retried = false) {
  let res
  try {
    res = await fetch(`${BASE_URL}${path}`, {
      method,
      credentials: 'include', // token disimpan di cookie httpOnly
      headers: body ? { 'Content-Type': 'application/json' } : undefined,
      body: body ? JSON.stringify(body) : undefined
    })
  } catch {
    throw new Error('Cannot reach the server. Please try again.')
  }

  // access token kedaluwarsa: perbarui sekali, lalu ulangi request
  if (res.status === 401 && !retried && !NO_REFRESH.includes(path)) {
    const refreshed = await fetch(`${BASE_URL}/auth/refresh`, { method: 'POST', credentials: 'include' })
    if (refreshed.ok) return request(path, { method, body }, true)
  }

  const data = await res.json().catch(() => null)
  if (!res.ok) {
    const error = new Error(data?.message || `Request failed (${res.status})`)
    error.status = res.status
    throw error
  }
  return data
}

export const api = {
  get: path => request(path),
  post: (path, body) => request(path, { method: 'POST', body }),
  put: (path, body) => request(path, { method: 'PUT', body }),
  delete: path => request(path, { method: 'DELETE' })
}

// path file dari backend (mis. /images/capster/x.svg) -> URL lengkap
export const fileUrl = path => (!path ? null : /^https?:\/\//.test(path) ? path : `${BASE_URL}${path}`)

export const formatRupiah = value => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(value)
