import React, { Suspense } from 'react'
import { Navigate, Outlet } from 'react-router-dom'

import ProtectedRoute from '../components/common/ProtectedRoute'
import AppLayout from '../components/layout/AppLayout'
import LeadsList from '../modules/leads/LeadsList'

const RouteLoader = ({ children }) => (
  <Suspense fallback={<div>Loading...</div>}>
    {children}
  </Suspense>
)

const ProtectedRoutes = [
  {
    element: (
      <RouteLoader>
        <ProtectedRoute>
          <Outlet />
        </ProtectedRoute>
      </RouteLoader>
    ),
    children: [
      {
        path: '/',
        element: <AppLayout />,
        children: [
          {
            index: true,
            element: <Navigate to="/leads" replace />,
          },
          {
            path: 'leads',
            element: <LeadsList />,
          },
        ],
      },
    ],
  },
]

export default ProtectedRoutes
