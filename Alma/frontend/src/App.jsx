import { Routes, Route, Link } from 'react-router-dom'
import ListarPacientes from './pages/ListarPacientes'
import RegistrarPaciente from './pages/RegistrarPaciente'
import EditarPaciente from './pages/EditarPaciente'
import ListarProfesionales from './pages/ListarProfesionales'
import RegistrarProfesional from './pages/RegistrarProfesional'
import EditarProfesional from './pages/EditarProfesional'
import './index.css'

function App() {
  return (
    <div className="app-container">
      <nav className="navbar navbar-expand-lg navbar-light">
        <div className="container">
          <Link className="navbar-brand fw-bold" to="/">
            Turnify 🏥
          </Link>
          <div className="navbar-nav ms-auto">
            <Link className="nav-link" to="/">Inicio</Link>
            <Link className="nav-link" to="/profesionales">Profesionales</Link>
            <Link className="nav-link" to="/pacientes">Pacientes</Link>
            <Link className="nav-link" to="/">Consultorios</Link>
            <Link className="nav-link" to="/">Turnos</Link>
            <button className="btn btn-primary btn-sm ms-3">Iniciar Sesión</button>
          </div>
        </div>
      </nav>

      <div className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/profesionales" element={<ListarProfesionales />} />
          <Route path="/profesionales/registrar" element={<RegistrarProfesional />} />
          <Route path="/profesionales/editar/:id" element={<EditarProfesional />} />
          <Route path="/pacientes" element={<ListarPacientes />} />
          <Route path="/pacientes/registrar" element={<RegistrarPaciente />} />
          <Route path="/pacientes/editar/:id" element={<EditarPaciente />} />
        </Routes>
      </div>
    </div>
  )
}

function Home() {
  return (
    <div className="content-card text-center">
      <h1 className="mb-4">Bienvenido a Turnify</h1>
      <p className="lead">Sistema de Gestión de Turnos para Centros de Salud</p>
      <div className="mt-4">
        <Link to="/profesionales" className="btn btn-primary btn-lg me-2">
          Ver Profesionales
        </Link>
        <Link to="/pacientes" className="btn btn-secondary btn-lg">
          Ver Pacientes
        </Link>
      </div>
    </div>
  )
}

export default App
