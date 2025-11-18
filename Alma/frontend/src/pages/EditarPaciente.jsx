import { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'

const API_URL = 'http://localhost:3001/api'

function EditarPaciente() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [obrasSociales, setObrasSociales] = useState([])
  const [provincias, setProvincias] = useState([])
  const [localidades, setLocalidades] = useState([])
  
  const [formData, setFormData] = useState({
    nombre: '',
    apellido: '',
    dni: '',
    email: '',
    telefono: '',
    fechaNacimiento: '',
    obraSocial: '',
    direccion: {
      calle: '',
      numero: '',
      piso: '',
      dpto: '',
      codigoPostal: '',
      provincia: '',
      localidad: ''
    }
  })

  useEffect(() => {
    cargarDatos()
    cargarPaciente()
  }, [id])

  const cargarDatos = async () => {
    try {
      const [osRes, provRes] = await Promise.all([
        fetch(`${API_URL}/obras-sociales`),
        fetch(`${API_URL}/provincias`)
      ])
      setObrasSociales(await osRes.json())
      setProvincias(await provRes.json())
    } catch (error) {
      console.error('Error al cargar datos:', error)
    }
  }

  const cargarPaciente = async () => {
    try {
      const response = await fetch(`${API_URL}/pacientes/${id}`)
      const data = await response.json()
      setFormData(data)
      
      // Cargar localidades de la provincia del paciente
      const provincia = provincias.find(p => p.nombre === data.direccion.provincia)
      if (provincia) {
        const locRes = await fetch(`${API_URL}/localidades/${provincia.id}`)
        setLocalidades(await locRes.json())
      }
    } catch (error) {
      console.error('Error al cargar paciente:', error)
    }
  }

  const handleProvinciaChange = async (e) => {
    const provinciaId = e.target.selectedOptions[0].dataset.id
    const provinciaNombre = e.target.value
    
    setFormData({
      ...formData,
      direccion: { ...formData.direccion, provincia: provinciaNombre, localidad: '' }
    })

    if (provinciaId) {
      try {
        const response = await fetch(`${API_URL}/localidades/${provinciaId}`)
        const data = await response.json()
        setLocalidades(data)
      } catch (error) {
        console.error('Error al cargar localidades:', error)
      }
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const response = await fetch(`${API_URL}/pacientes/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      })
      if (response.ok) {
        alert('Paciente actualizado exitosamente')
        navigate('/pacientes')
      }
    } catch (error) {
      console.error('Error al actualizar paciente:', error)
      alert('Error al actualizar paciente')
    }
  }

  return (
    <div className="content-card">
      <h2 className="mb-4 text-center">Editar Paciente</h2>
      
      <form onSubmit={handleSubmit}>
        <div className="row mb-3">
          <div className="col-md-6">
            <label className="form-label">Nombre *</label>
            <input
              type="text"
              className="form-control"
              required
              value={formData.nombre}
              onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
            />
          </div>
          <div className="col-md-6">
            <label className="form-label">Apellido *</label>
            <input
              type="text"
              className="form-control"
              required
              value={formData.apellido}
              onChange={(e) => setFormData({ ...formData, apellido: e.target.value })}
            />
          </div>
        </div>

        <div className="row mb-3">
          <div className="col-md-6">
            <label className="form-label">DNI *</label>
            <input
              type="text"
              className="form-control"
              required
              value={formData.dni}
              onChange={(e) => setFormData({ ...formData, dni: e.target.value })}
            />
          </div>
          <div className="col-md-6">
            <label className="form-label">Email *</label>
            <input
              type="email"
              className="form-control"
              required
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            />
          </div>
        </div>

        <div className="row mb-3">
          <div className="col-md-6">
            <label className="form-label">Teléfono</label>
            <input
              type="tel"
              className="form-control"
              value={formData.telefono}
              onChange={(e) => setFormData({ ...formData, telefono: e.target.value })}
            />
          </div>
          <div className="col-md-6">
            <label className="form-label">Fecha de Nacimiento *</label>
            <input
              type="date"
              className="form-control"
              required
              value={formData.fechaNacimiento}
              onChange={(e) => setFormData({ ...formData, fechaNacimiento: e.target.value })}
            />
          </div>
        </div>

        <div className="mb-3">
          <label className="form-label">Obra Social *</label>
          <select
            className="form-select"
            required
            value={formData.obraSocial}
            onChange={(e) => setFormData({ ...formData, obraSocial: e.target.value })}
          >
            <option value="">Seleccione una obra social</option>
            {obrasSociales.map((os, index) => (
              <option key={index} value={os}>{os}</option>
            ))}
          </select>
        </div>

        <h5 className="mt-4 mb-3">Dirección</h5>

        <div className="row mb-3">
          <div className="col-md-8">
            <label className="form-label">Calle</label>
            <input
              type="text"
              className="form-control"
              value={formData.direccion.calle}
              onChange={(e) => setFormData({
                ...formData,
                direccion: { ...formData.direccion, calle: e.target.value }
              })}
            />
          </div>
          <div className="col-md-4">
            <label className="form-label">Número</label>
            <input
              type="text"
              className="form-control"
              value={formData.direccion.numero}
              onChange={(e) => setFormData({
                ...formData,
                direccion: { ...formData.direccion, numero: e.target.value }
              })}
            />
          </div>
        </div>

        <div className="row mb-3">
          <div className="col-md-4">
            <label className="form-label">Piso</label>
            <input
              type="text"
              className="form-control"
              value={formData.direccion.piso}
              onChange={(e) => setFormData({
                ...formData,
                direccion: { ...formData.direccion, piso: e.target.value }
              })}
            />
          </div>
          <div className="col-md-4">
            <label className="form-label">Dpto</label>
            <input
              type="text"
              className="form-control"
              value={formData.direccion.dpto}
              onChange={(e) => setFormData({
                ...formData,
                direccion: { ...formData.direccion, dpto: e.target.value }
              })}
            />
          </div>
          <div className="col-md-4">
            <label className="form-label">Código Postal</label>
            <input
              type="text"
              className="form-control"
              value={formData.direccion.codigoPostal}
              onChange={(e) => setFormData({
                ...formData,
                direccion: { ...formData.direccion, codigoPostal: e.target.value }
              })}
            />
          </div>
        </div>

        <div className="row mb-3">
          <div className="col-md-6">
            <label className="form-label">Provincia *</label>
            <select
              className="form-select"
              required
              value={formData.direccion.provincia}
              onChange={handleProvinciaChange}
            >
              <option value="">Seleccione una provincia</option>
              {provincias.map((prov) => (
                <option key={prov.id} value={prov.nombre} data-id={prov.id}>
                  {prov.nombre}
                </option>
              ))}
            </select>
          </div>
          <div className="col-md-6">
            <label className="form-label">Localidad *</label>
            <select
              className="form-select"
              required
              disabled={!formData.direccion.provincia}
              value={formData.direccion.localidad}
              onChange={(e) => setFormData({
                ...formData,
                direccion: { ...formData.direccion, localidad: e.target.value }
              })}
            >
              <option value="">Seleccione una localidad</option>
              {localidades.map((loc, index) => (
                <option key={index} value={loc}>{loc}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="d-flex gap-2 justify-content-end mt-4">
          <button type="button" className="btn btn-secondary" onClick={() => navigate('/pacientes')}>
            Cancelar
          </button>
          <button type="submit" className="btn btn-primary">
            Actualizar
          </button>
        </div>
      </form>
    </div>
  )
}

export default EditarPaciente
