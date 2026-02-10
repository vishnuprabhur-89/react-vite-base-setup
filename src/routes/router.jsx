import React from 'react'
import { createBrowserRouter, Navigate } from 'react-router-dom'

import PublicRoutes from './PublicRoutes'
import ProtectedRoutes from './ProtectedRoutes'

export const router = createBrowserRouter(
  [
    ...PublicRoutes,
    ...ProtectedRoutes,
    {
      path: '*',
      element: <Navigate to="/login" replace />,
    },
  ],
  {
    future: {
      v7_startTransition: true,
      v7_relativeSplatPath: true,
    },
  }
)
