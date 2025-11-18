import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'

const API_URL = 'http://localhost:3001/api'

function ListarProfesionales() {
  const [profesionales, setProfesionales] = useState([])
  const [especialidades, setEspecialidades] = useState([])
  const [filtroEspecialidad, setFiltroEspecialidad] = useState('')
  const [busqueda, setBusqueda] = useState('')
  const [selectedProfesional, setSelectedProfesional] = useState(null)

  useEffect(() => {
    cargarDatos()
  }, [])

  const cargarDatos = async () => {
    try {
      const [profRes, espRes] = await Promise.all([
        fetch(`${API_URL}/profesionales`),
        fetch(`${API_URL}/especialidades`)
      ])
      setProfesionales(await profRes.json())
      setEspecialidades(await espRes.json())
    } catch (error) {
      console.error('Error al cargar datos:', error)
    }
  }

  const eliminarProfesional = async (id) => {
    if (window.confirm('¿Está seguro de eliminar este profesional?')) {
      try {
        await fetch(`${API_URL}/profesionales/${id}`, { method: 'DELETE' })
        cargarDatos()
      } catch (error) {
        console.error('Error al eliminar profesional:', error)
      }
    }
  }

  const profesionalesFiltrados = profesionales.filter(p => {
    const matchEspecialidad = !filtroEspecialidad || 
      p.especialidades.some(e => e.id === parseInt(filtroEspecialidad))
    const matchBusqueda = 
      p.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
      p.apellido.toLowerCase().includes(busqueda.toLowerCase()) ||
      p.cuil.includes(busqueda)
    return matchEspecialidad && matchBusqueda
  })

  return (
    <div className="content-card">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Nuestros Profesionales</h2>
        <Link to="/profesionales/registrar" className="btn btn-primary">
          + Registrar Profesional
        </Link>
      </div>

      <div className="row mb-4">
        <div className="col-md-3">
          <h5>Especialidades</h5>
          <div className="d-flex flex-column gap-2">
            <button
              className={`btn btn-sm ${!filtroEspecialidad ? 'btn-primary' : 'btn-outline-primary'}`}
              onClick={() => setFiltroEspecialidad('')}
            >
              Todas
            </button>
            {especialidades.map(esp => (
              <button
                key={esp.id}
                className={`btn btn-sm ${filtroEspecialidad === esp.id.toString() ? 'btn-primary' : 'btn-outline-primary'}`}
                onClick={() => setFiltroEspecialidad(esp.id.toString())}
              >
                {esp.nombre}
              </button>
            ))}
          </div>
        </div>

        <div className="col-md-9">
          <input
            type="text"
            className="form-control mb-4"
            placeholder="Buscar por nombre, apellido o CUIL..."
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
          />

          <div className="row">
            {profesionalesFiltrados.map(prof => (
              <div key={prof.id} className="col-md-6 mb-4">
                <div className="card h-100">
                  <div className="card-body text-center">
                    <div className="mb-3">
                      <img
                        src={`/diverse-medical-team.png?height=150&width=150&query=doctor%20${prof.sexo}`}
                        alt={`${prof.nombre} ${prof.apellido}`}
                        className="rounded-circle"
                        style={{ width: '120px', height: '120px', objectFit: 'cover' }}
                      />
                    </div>
                    <h5 className="card-title">{prof.nombre} {prof.apellido}</h5>
                    <p className="text-muted mb-2">
                      {prof.especialidades.find(e => e.esPrincipal)?.nombre || 'N/A'}
                    </p>
                    <p className="small">
                      <strong>Email:</strong> {prof.email}
                    </p>
                    <p className="small">
                      <strong>Teléfono:</strong> {prof.telefono}
                    </p>
                    <div className="d-grid gap-2 mt-3">
                      <button
                        className="btn btn-sm btn-info"
                        onClick={() => setSelectedProfesional(prof)}
                      >
                        👁️ Ver Detalles
                      </button>
                      <Link
                        to={`/profesionales/editar/${prof.id}`}
                        className="btn btn-sm btn-warning"
                      >
                        ✏️ Editar
                      </Link>
                      <button
                        className="btn btn-sm btn-danger"
                        onClick={() => eliminarProfesional(prof.id)}
                      >
                        🗑️ Dar de Baja
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {profesionalesFiltrados.length === 0 && (
            <div className="alert alert-info">
              No se encontraron profesionales con los filtros seleccionados.
            </div>
          )}
        </div>
      </div>

      {/* Modal de detalles */}
      {selectedProfesional && (
        <div className="modal show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog modal-lg">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Detalles del Profesional</h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={() => setSelectedProfesional(null)}
                ></button>
              </div>
              <div className="modal-body">
                <div className="row">
                  <div className="col-md-6">
                    <h6 className="fw-bold mb-3">Datos Personales</h6>
                    <p><strong>Nombre:</strong> {selectedProfesional.nombre}</p>
                    <p><strong>Apellido:</strong> {selectedProfesional.apellido}</p>
                    <p><strong>Sexo:</strong> {selectedProfesional.sexo}</p>
                    <p><strong>CUIL:</strong> {selectedProfesional.cuil}</p>
                    <p><strong>Email:</strong> {selectedProfesional.email}</p>
                    <p><strong>Teléfono:</strong> {selectedProfesional.telefono}</p>
                  </div>
                  <div className="col-md-6">
                    <h6 className="fw-bold mb-3">Dirección</h6>
                    <p><strong>Calle:</strong> {selectedProfesional.direccion.calle}</p>
                    <p><strong>Número:</strong> {selectedProfesional.direccion.numero}</p>
                    {selectedProfesional.direccion.piso && (
                      <p><strong>Piso:</strong> {selectedProfesional.direccion.piso}</p>
                    )}
                    {selectedProfesional.direccion.dpto && (
                      <p><strong>Dpto:</strong> {selectedProfesional.direccion.dpto}</p>
                    )}
                    <p><strong>Código Postal:</strong> {selectedProfesional.direccion.codigoPostal}</p>
                    <p><strong>Provincia:</strong> {selectedProfesional.direccion.provincia}</p>
                    <p><strong>Localidad:</strong> {selectedProfesional.direccion.localidad}</p>
                  </div>
                </div>
                <h6 className="fw-bold mt-4 mb-2">Especialidades</h6>
                <table className="table table-sm">
                  <thead>
                    <tr>
                      <th>Especialidad</th>
                      <th>Matrícula</th>
                      <th>Principal</th>
                    </tr>
                  </thead>
                  <tbody>
                    {selectedProfesional.especialidades.map((esp, idx) => (
                      <tr key={idx}>
                        <td>{esp.nombre}</td>
                        <td>{esp.matricula}</td>
                        <td>{esp.esPrincipal ? '✓' : ''}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setSelectedProfesional(null)}
                >
                  Cerrar
                </button>
                <Link
                  to={`/profesionales/editar/${selectedProfesional.id}`}
                  className="btn btn-primary"
                >
                  Editar Profesional
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default ListarProfesionales
