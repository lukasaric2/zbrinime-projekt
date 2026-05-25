import 'bootstrap/dist/css/bootstrap.min.css'
import './App.css'
import { Container } from 'react-bootstrap'
import Izbornik from './components/Izbornik'
import { Route, Routes } from 'react-router-dom'
import { RouteNames } from './constants'
import Home from './pages/Home'
import OtpadPregled from './pages/otpad/OtpadPregled'
import OtpadNovi from './pages/otpad/OtpadNovi'
import OtpadPromjena from './pages/otpad/OtpadPromjena'

function App() {

  return (
    <>
      <Izbornik />
      <Container>
        <Routes>
          <Route path={RouteNames.HOME} element={<Home />} />
          <Route path={RouteNames.OTPAD} element={<OtpadPregled />} />
          <Route path={RouteNames.OTPAD_NOVI} element={<OtpadNovi />} />
          <Route path={RouteNames.OTPAD_PROMJENA} element={<OtpadPromjena />} />
        </Routes>
        <hr style={{ borderColor: '#d8f3dc', marginTop: '32px' }} />
        <p style={{ textAlign: 'center', color: '#2d6a4f', fontFamily: 'Trebuchet MS, sans-serif', fontSize: '0.85rem' }}>
          &copy; ZbriniMe | <span>Luka Sarić</span> — Jer priroda nema zamjenu.
        </p>
      </Container>
    </>
  )
}

export default App
