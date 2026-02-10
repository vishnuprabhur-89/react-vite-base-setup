import React, { Suspense } from 'react'
import { Navigate, Outlet } from 'react-router-dom'
import Login from '../modules/auth/Login'

const RouteLoader = ({ children }) => (
  <Suspense fallback={<div>Loading...</div>}>
    {children}
  </Suspense>
)

const PublicRoutes = [
  {
    path: '/',
    element: (
      <RouteLoader>
        <Outlet />
      </RouteLoader>
    ),
    children: [
      {
        path: 'login',
        element: <Login />,
      },
      {
        index: true,
        element: <Navigate to="/login" replace />,
      },
    ],
  },
]

export default PublicRoutes
