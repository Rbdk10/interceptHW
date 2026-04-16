import { Outlet } from 'react-router-dom'
import Navbar from '../components/Navbar'
import ConnectionDot from '../components/ConnectionDot'

export default function RootLayout() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <Outlet />
      </main>
      <ConnectionDot />
    </div>
  )
}
