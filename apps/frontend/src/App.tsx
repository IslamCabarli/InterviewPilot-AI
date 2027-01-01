import { lazy, Suspense } from 'react'
import { Route, Routes } from 'react-router'
import { GuestRoute } from './auth/GuestRoute'
import { ProtectedRoute } from './auth/ProtectedRoute'
import Layout from './components/Layout'
import LoadingScreen from './components/LoadingScreen'
import Contact from './pages/Contact'
import Landing from './pages/Landing'
import NotFound from './pages/NotFound'
import Pricing from './pages/Pricing'
import Privacy from './pages/Privacy'
import QuestionGuidePage from './pages/QuestionGuidePage'
import QuestionsHub from './pages/QuestionsHub'
import Terms from './pages/Terms'
import TrackLanding from './pages/TrackLanding'
import Troubleshooting from './pages/Troubleshooting'

const Login = lazy(() => import('./pages/Login'))
const Register = lazy(() => import('./pages/Register'))
const ForgotPassword = lazy(() => import('./pages/ForgotPassword'))
const ResetPassword = lazy(() => import('./pages/ResetPassword'))
const SharedReport = lazy(() => import('./pages/SharedReport'))
const Dashboard = lazy(() => import('./pages/Dashboard'))
const Interview = lazy(() => import('./pages/Interview'))
const InterviewReport = lazy(() => import('./pages/InterviewReport'))
const Profile = lazy(() => import('./pages/Profile'))
const Settings = lazy(() => import('./pages/Settings'))
const UiKit = lazy(() => import('./pages/UiKit'))
const Billing = lazy(() => import('./pages/Billing'))

export default function App() {
  return (
    <Suspense fallback={<LoadingScreen />}>
      <Routes>
        <Route element={<GuestRoute />}>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/reset-password" element={<ResetPassword />} />
        </Route>

        {/* Public indexable SEO pages (accessible to crawlers, guests, and signed-in users) */}
        <Route path="/" element={<Landing locale="az" />} />
        <Route path="/en" element={<Landing locale="en" />} />
        <Route path="/ru" element={<Landing locale="ru" />} />
        <Route path="/interviews/:slug" element={<TrackLanding />} />
        <Route path="/questions" element={<QuestionsHub />} />
        <Route path="/questions/:slug" element={<QuestionGuidePage />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="/troubleshooting" element={<Troubleshooting />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/share/:token" element={<SharedReport />} />

        <Route element={<ProtectedRoute />}>
          <Route element={<Layout />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/interview" element={<Interview />} />
            <Route path="/interviews/:id/report" element={<InterviewReport />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/billing" element={<Billing />} />
          </Route>
        </Route>

        {import.meta.env.DEV && <Route path="/ui" element={<UiKit />} />}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Suspense>
  )
}