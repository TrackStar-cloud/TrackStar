import React from 'react'
import { BrowserRouter, HashRouter } from 'react-router-dom'
import { AppRoutes } from './routes'

// BrowserRouter uses the HTML5 history API which requires a real web server.
// Under Electron the app loads via file://, so we use HashRouter instead
// (URLs become /#/habits, /#/workouts etc. — works perfectly with file://).
// When deployed to the web (Vercel/Netlify), BrowserRouter is used as normal.
const isElectron = window.location.protocol === 'file:'

export default function App() {
  return isElectron ? (
    <HashRouter>
      <AppRoutes />
    </HashRouter>
  ) : (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  )
}
