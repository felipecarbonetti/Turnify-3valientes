import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'

const API_URL = 'http://localhost:3001/api'

function ListarPacientes() {
  const [pacientes, setPacientes] = useState([])
  const [busqueda, setBusqueda] = useState('')
  const [selectedPaciente, setSelectedPaciente] = useState(null)

  useEffect(() => {
    cargarPacientes()
  }, [])

  const cargarPacientes = async () => {
    try {
      const response = await fetch(`${API_URL}/pacientes`)
      const data = await response.json()
      setPacientes(data)
    } catch (error) {
      console.error('Error al cargar pacientes:', error)
    }
  }

  const eliminarPaciente = async (id) => {
    if (window.confirm('¿Está seguro de eliminar este paciente?')) {
      try {
        await fetch(`${API_URL}/pacientes/${id}`, { method: 'DELETE' })
        cargarPacientes()
      } catch (error) {
        console.error('Error al eliminar paciente:', error)
      }
    }
  }

  const pacientesFiltrados = pacientes.filter(p =>
    p.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
    p.apellido.toLowerCase().includes(busqueda.toLowerCase()) ||
    p.dni.includes(busqueda)
  )

  return (
    <div className="content-card">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Pacientes</h2>
        <Link to="/pacientes/registrar" className="btn btn-primary">
          + Registrar Paciente
        </Link>
      </div>

      <input
        type="text"
        className="form-control mb-4"
        placeholder="Buscar por nombre, apellido o DNI..."
        value={busqueda}
        onChange={(e) => setBusqueda(e.target.value)}
      />

      <div className="table-responsive">
        <table className="table table-hover">
          <thead>
            <tr>
              <th>Nombre</th>
              <th>Apellido</th>
              <th>DNI</th>
              <th>Teléfono</th>
              <th>Obra Social</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {pacientesFiltrados.map(paciente => (
              <tr key={paciente.id}>
                <td>{paciente.nombre}</td>
                <td>{paciente.apellido}</td>
                <td>{paciente.dni}</td>
                <td>{paciente.telefono}</td>
                <td>{paciente.obraSocial}</td>
                <td className="table-actions">
                  <button
                    className="btn btn-sm btn-info"
                    onClick={() => setSelectedPaciente(paciente)}
                  >
                    👁️
                  </button>
                  <Link
                    to={`/pacientes/editar/${paciente.id}`}
                    className="btn btn-sm btn-warning"
                  >
                    ✏️
                  </Link>
                  <button
                    className="btn btn-sm btn-danger"
                    onClick={() => eliminarPaciente(paciente.id)}
                  >
                    🗑️
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Modal de detalles */}
      {selectedPaciente && (
        <div className="modal show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog modal-lg">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Detalles del Paciente</h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={() => setSelectedPaciente(null)}
                ></button>
              </div>
              <div className="modal-body">
                <div className="row">
                  <div className="col-md-6">
                    <h6 className="fw-bold mb-3">Datos Personales</h6>
                    <p><strong>Nombre:</strong> {selectedPaciente.nombre}</p>
                    <p><strong>Apellido:</strong> {selectedPaciente.apellido}</p>
                    <p><strong>DNI:</strong> {selectedPaciente.dni}</p>
                    <p><strong>Email:</strong> {selectedPaciente.email}</p>
                    <p><strong>Teléfono:</strong> {selectedPaciente.telefono}</p>
                    <p><strong>Fecha de Nacimiento:</strong> {selectedPaciente.fechaNacimiento}</p>
                    <p><strong>Obra Social:</strong> {selectedPaciente.obraSocial}</p>
                  </div>
                  <div className="col-md-6">
                    <h6 className="fw-bold mb-3">Dirección</h6>
                    <p><strong>Calle:</strong> {selectedPaciente.direccion.calle}</p>
                    <p><strong>Número:</strong> {selectedPaciente.direccion.numero}</p>
                    {selectedPaciente.direccion.piso && (
                      <p><strong>Piso:</strong> {selectedPaciente.direccion.piso}</p>
                    )}
                    {selectedPaciente.direccion.dpto && (
                      <p><strong>Dpto:</strong> {selectedPaciente.direccion.dpto}</p>
                    )}
                    <p><strong>Código Postal:</strong> {selectedPaciente.direccion.codigoPostal}</p>
                    <p><strong>Provincia:</strong> {selectedPaciente.direccion.provincia}</p>
                    <p><strong>Localidad:</strong> {selectedPaciente.direccion.localidad}</p>
                  </div>
                </div>
              </div>
              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setSelectedPaciente(null)}
                >
                  Cerrar
                </button>
                <Link
                  to={`/pacientes/editar/${selectedPaciente.id}`}
                  className="btn btn-primary"
                >
                  Editar Paciente
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default ListarPacientes
