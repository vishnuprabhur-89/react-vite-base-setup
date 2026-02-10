export const isAuthenticated = () => {
  return Boolean(localStorage.getItem('token'))
}

export const login = (token) => {
  localStorage.setItem('token', token)
}

export const logout = () => {
  localStorage.clear()
}
