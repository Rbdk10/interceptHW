import { BrowserRouter, Routes, Route } from 'react-router-dom'
import RootLayout from './layouts/RootLayout'
import Home from './pages/Home'
import Gurus from './pages/Gurus'
import Profile from './pages/Profile'
import ProtectedRoute from './components/ProtectedRoute'
import SignIn from './pages/SignIn'
import SignUp from './pages/SignUp'
import Verify from './pages/Verify'
import BecomeAGuru from './pages/BecomeAGuru'
import GuruRequests from './pages/GuruRequests'
import AdminRoute from './components/AdminRoute'
import NotFound from './pages/NotFound'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<RootLayout />}>
          <Route index element={<Home />} />
          <Route path="gurus" element={<Gurus />} />
          <Route path="profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
          <Route path="sign-in" element={<SignIn />} />
          <Route path="sign-up" element={<SignUp />} />
          <Route path="verify" element={<Verify />} />
          <Route path="become-a-guru" element={<ProtectedRoute><BecomeAGuru /></ProtectedRoute>} />
          <Route path="guru-requests" element={<AdminRoute><GuruRequests /></AdminRoute>} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
