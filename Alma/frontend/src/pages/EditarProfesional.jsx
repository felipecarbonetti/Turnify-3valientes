import { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'

const API_URL = 'http://localhost:3001/api'

function EditarProfesional() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [provincias, setProvincias] = useState([])
  const [localidades, setLocalidades] = useState([])
  const [especialidades, setEspecialidades] = useState([])
  const [errors, setErrors] = useState({})

  const [form, setForm] = useState({
    nombre: '',
    apellido: '',
    sexo: '',
    cuil: '',
    email: '',
    telefono: '',
    direccion: {
      calle: '',
      numero: '',
      piso: '',
      dpto: '',
      codigoPostal: '',
      provincia: '',
      localidad: ''
    },
    especialidades: []
  })

  useEffect(() => {
    cargarCatalogos()
    cargarProfesional()
  }, [id])

  useEffect(() => {
    if (form.direccion.provincia) {
      cargarLocalidades()
    }
  }, [form.direccion.provincia])

  const cargarCatalogos = async () => {
    try {
      const [provRes, espRes] = await Promise.all([
        fetch(`${API_URL}/provincias`),
        fetch(`${API_URL}/especialidades`)
      ])
      setProvincias(await provRes.json())
      setEspecialidades(await espRes.json())
    } catch (error) {
      console.error('Error al cargar catálogos:', error)
    }
  }

  const cargarProfesional = async () => {
    try {
      const response = await fetch(`${API_URL}/profesionales/${id}`)
      const data = await response.json()
      setForm(data)
    } catch (error) {
      console.error('Error al cargar profesional:', error)
    }
  }

  const cargarLocalidades = async () => {
    try {
      const provincia = provincias.find(p => p.nombre === form.direccion.provincia)
      if (provincia) {
        const response = await fetch(`${API_URL}/localidades/${provincia.id}`)
        const data = await response.json()
        setLocalidades(data)
      }
    } catch (error) {
      console.error('Error al cargar localidades:', error)
    }
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    if (name.startsWith('direccion.')) {
      const field = name.split('.')[1]
      setForm({
        ...form,
        direccion: { ...form.direccion, [field]: value }
      })
    } else {
      setForm({ ...form, [name]: value })
    }
  }

  const toggleEspecialidad = (especialidadId, nombre) => {
    const existe = form.especialidades.find(e => e.id === especialidadId)
    if (existe) {
      setForm({
        ...form,
        especialidades: form.especialidades.filter(e => e.id !== especialidadId)
      })
    } else {
      setForm({
        ...form,
        especialidades: [
          ...form.especialidades,
          { id: especialidadId, nombre, matricula: '', esPrincipal: false }
        ]
      })
    }
  }

  const updateMatricula = (especialidadId, matricula) => {
    setForm({
      ...form,
      especialidades: form.especialidades.map(e =>
        e.id === especialidadId ? { ...e, matricula } : e
      )
    })
  }

  const setPrincipal = (especialidadId) => {
    setForm({
      ...form,
      especialidades: form.especialidades.map(e => ({
        ...e,
        esPrincipal: e.id === especialidadId
      }))
    })
  }

  const validateForm = () => {
    const newErrors = {}
    if (!form.nombre.trim()) newErrors.nombre = 'El nombre es obligatorio'
    if (!form.apellido.trim()) newErrors.apellido = 'El apellido es obligatorio'
    if (!form.sexo) newErrors.sexo = 'Debe seleccionar un sexo'
    if (!form.cuil.trim()) newErrors.cuil = 'El CUIL es obligatorio'
    if (!form.email.trim()) newErrors.email = 'El email es obligatorio'
    if (!form.telefono.trim()) newErrors.telefono = 'El teléfono es obligatorio'
    if (!form.direccion.provincia) newErrors.provincia = 'La provincia es obligatoria'
    if (!form.direccion.localidad) newErrors.localidad = 'La localidad es obligatoria'
    if (form.especialidades.length === 0) newErrors.especialidades = 'Debe seleccionar al menos una especialidad'

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!validateForm()) return

    try {
      const response = await fetch(`${API_URL}/profesionales/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      })

      if (response.ok) {
        alert('Profesional actualizado exitosamente')
        navigate('/profesionales')
      } else {
        alert('Error al actualizar profesional')
      }
    } catch (error) {
      console.error('Error:', error)
      alert('Error al actualizar profesional')
    }
  }

  return (
    <div className="content-card" style={{ maxWidth: '1000px', margin: '2rem auto' }}>
      <h2 className="text-center mb-4">Editar Profesional</h2>

      <form onSubmit={handleSubmit}>
        {/* ... same form structure as RegistrarProfesional but with PUT request ... */}
        <div className="row mb-3">
          <div className="col-md-6">
            <label className="form-label">Nombre *</label>
            <input
              type="text"
              name="nombre"
              className={`form-control ${errors.nombre ? 'is-invalid' : ''}`}
              value={form.nombre}
              onChange={handleChange}
            />
            {errors.nombre && <div className="invalid-feedback d-block">{errors.nombre}</div>}
          </div>
          <div className="col-md-6">
            <label className="form-label">Apellido *</label>
            <input
              type="text"
              name="apellido"
              className={`form-control ${errors.apellido ? 'is-invalid' : ''}`}
              value={form.apellido}
              onChange={handleChange}
            />
            {errors.apellido && <div className="invalid-feedback d-block">{errors.apellido}</div>}
          </div>
        </div>

        <div className="mb-3">
          <label className="form-label">Sexo *</label>
          <div className="d-flex gap-4">
            <div className="form-check">
              <input
                className="form-check-input"
                type="radio"
                name="sexo"
                value="Masculino"
                checked={form.sexo === 'Masculino'}
                onChange={handleChange}
              />
              <label className="form-check-label">Masculino</label>
            </div>
            <div className="form-check">
              <input
                className="form-check-input"
                type="radio"
                name="sexo"
                value="Femenino"
                checked={form.sexo === 'Femenino'}
                onChange={handleChange}
              />
              <label className="form-check-label">Femenino</label>
            </div>
          </div>
          {errors.sexo && <div className="text-danger small mt-1">{errors.sexo}</div>}
        </div>

        <div className="row mb-3">
          <div className="col-md-6">
            <label className="form-label">CUIL *</label>
            <input
              type="text"
              name="cuil"
              className={`form-control ${errors.cuil ? 'is-invalid' : ''}`}
              value={form.cuil}
              onChange={handleChange}
            />
            {errors.cuil && <div className="invalid-feedback d-block">{errors.cuil}</div>}
          </div>
          <div className="col-md-6">
            <label className="form-label">Email *</label>
            <input
              type="email"
              name="email"
              className={`form-control ${errors.email ? 'is-invalid' : ''}`}
              value={form.email}
              onChange={handleChange}
            />
            {errors.email && <div className="invalid-feedback d-block">{errors.email}</div>}
          </div>
        </div>

        <div className="mb-3">
          <label className="form-label">Teléfono *</label>
          <input
            type="tel"
            name="telefono"
            className={`form-control ${errors.telefono ? 'is-invalid' : ''}`}
            value={form.telefono}
            onChange={handleChange}
          />
          {errors.telefono && <div className="invalid-feedback d-block">{errors.telefono}</div>}
        </div>

        <h5 className="mt-4 mb-3">Dirección</h5>

        <div className="row mb-3">
          <div className="col-md-6">
            <label className="form-label">Calle</label>
            <input
              type="text"
              name="direccion.calle"
              className="form-control"
              value={form.direccion.calle}
              onChange={handleChange}
            />
          </div>
          <div className="col-md-3">
            <label className="form-label">Número</label>
            <input
              type="text"
              name="direccion.numero"
              className="form-control"
              value={form.direccion.numero}
              onChange={handleChange}
            />
          </div>
          <div className="col-md-3">
            <label className="form-label">Código Postal</label>
            <input
              type="text"
              name="direccion.codigoPostal"
              className="form-control"
              value={form.direccion.codigoPostal}
              onChange={handleChange}
            />
          </div>
        </div>

        <div className="row mb-3">
          <div className="col-md-3">
            <label className="form-label">Piso</label>
            <input
              type="text"
              name="direccion.piso"
              className="form-control"
              value={form.direccion.piso}
              onChange={handleChange}
            />
          </div>
          <div className="col-md-3">
            <label className="form-label">Dpto</label>
            <input
              type="text"
              name="direccion.dpto"
              className="form-control"
              value={form.direccion.dpto}
              onChange={handleChange}
            />
          </div>
          <div className="col-md-3">
            <label className="form-label">Provincia *</label>
            <select
              name="direccion.provincia"
              className={`form-select ${errors.provincia ? 'is-invalid' : ''}`}
              value={form.direccion.provincia}
              onChange={handleChange}
            >
              <option value="">Seleccione</option>
              {provincias.map(prov => (
                <option key={prov.id} value={prov.nombre}>{prov.nombre}</option>
              ))}
            </select>
            {errors.provincia && <div className="invalid-feedback d-block">{errors.provincia}</div>}
          </div>
          <div className="col-md-3">
            <label className="form-label">Localidad *</label>
            <select
              name="direccion.localidad"
              className={`form-select ${errors.localidad ? 'is-invalid' : ''}`}
              value={form.direccion.localidad}
              onChange={handleChange}
              disabled={!form.direccion.provincia}
            >
              <option value="">Seleccione</option>
              {localidades.map((loc, idx) => (
                <option key={idx} value={loc}>{loc}</option>
              ))}
            </select>
            {errors.localidad && <div className="invalid-feedback d-block">{errors.localidad}</div>}
          </div>
        </div>

        <h5 className="mt-4 mb-3">Especialidades *</h5>
        {errors.especialidades && <div className="alert alert-danger small">{errors.especialidades}</div>}

        <div className="table-responsive mb-4">
          <table className="table table-bordered">
            <thead>
              <tr>
                <th width="40%">Seleccionar</th>
                <th width="40%">Matrícula</th>
                <th width="20%" className="text-center">Principal</th>
              </tr>
            </thead>
            <tbody>
              {especialidades.map(esp => {
                const seleccionada = form.especialidades.find(e => e.id === esp.id)
                return (
                  <tr key={esp.id}>
                    <td>
                      <div className="form-check">
                        <input
                          type="checkbox"
                          className="form-check-input"
                          checked={!!seleccionada}
                          onChange={() => toggleEspecialidad(esp.id, esp.nombre)}
                        />
                        <label className="form-check-label ms-2">{esp.nombre}</label>
                      </div>
                    </td>
                    <td>
                      {seleccionada && (
                        <input
                          type="text"
                          className="form-control form-control-sm"
                          placeholder="Ej: MN12345"
                          value={seleccionada.matricula}
                          onChange={(e) => updateMatricula(esp.id, e.target.value)}
                        />
                      )}
                    </td>
                    <td className="text-center">
                      {seleccionada && (
                        <input
                          type="radio"
                          name="principal"
                          checked={seleccionada.esPrincipal}
                          onChange={() => setPrincipal(esp.id)}
                        />
                      )}
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>

        <div className="d-flex gap-2 justify-content-end mt-4">
          <button type="button" className="btn btn-secondary" onClick={() => navigate('/profesionales')}>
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

export default EditarProfesional
