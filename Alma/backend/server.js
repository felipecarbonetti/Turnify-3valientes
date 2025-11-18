const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 3001;

// Middlewares
app.use(cors());
app.use(express.json());

// Base de datos en memoria
let pacientes = [
  {
    id: 1,
    nombre: 'Lucía',
    apellido: 'González',
    dni: '30123456',
    email: 'lucia.g@example.com',
    telefono: '3511234567',
    fechaNacimiento: '1990-03-12',
    obraSocial: 'OSDE',
    direccion: {
      calle: 'Av. Colón',
      numero: '1234',
      piso: '2',
      dpto: '',
      codigoPostal: '5000',
      provincia: 'Córdoba',
      localidad: 'Córdoba Capital'
    }
  },
  {
    id: 2,
    nombre: 'Martín',
    apellido: 'Pérez',
    dni: '27876543',
    email: 'martin.p@example.com',
    telefono: '2619876543',
    fechaNacimiento: '1985-07-20',
    obraSocial: 'PAMI',
    direccion: {
      calle: 'San Martín',
      numero: '567',
      piso: '',
      dpto: '',
      codigoPostal: '5500',
      provincia: 'Mendoza',
      localidad: 'Mendoza Capital'
    }
  }
];

let profesionales = [
  {
    id: 1,
    nombre: 'Gabriel',
    apellido: 'Giron',
    sexo: 'Masculino',
    cuil: '20345678901',
    email: 'gabi@salud.com',
    telefono: '3511234567',
    direccion: {
      calle: 'Av. Libertad',
      numero: '500',
      piso: '3',
      dpto: 'A',
      codigoPostal: '5000',
      provincia: 'Córdoba',
      localidad: 'Córdoba Capital'
    },
    especialidades: [
      { id: 1, nombre: 'Cardiología', matricula: 'MN12345', esPrincipal: true }
    ]
  }
];

let especialidades = [
  { id: 1, nombre: 'Cardiología' },
  { id: 2, nombre: 'Pediatría' },
  { id: 3, nombre: 'Kinesiología' },
  { id: 4, nombre: 'Fonoaudiología' },
  { id: 5, nombre: 'Psiquiatría' },
  { id: 6, nombre: 'Psicología' },
  { id: 7, nombre: 'Medicina General' },
  { id: 8, nombre: 'Psicomotricidad' }
];

const obrasSociales = ['OSDE', 'Swiss Medical', 'PAMI', 'Galeno', 'Medifé', 'Sancor Salud', 'OSECAC', 'IOMA'];

const provincias = [
  { id: 1, nombre: 'Buenos Aires' },
  { id: 2, nombre: 'Córdoba' },
  { id: 3, nombre: 'Santa Fe' },
  { id: 4, nombre: 'Mendoza' },
  { id: 5, nombre: 'Tucumán' }
];

const localidades = {
  1: ['La Plata', 'Mar del Plata', 'Bahía Blanca', 'Tandil'],
  2: ['Córdoba Capital', 'Villa Carlos Paz', 'Río Cuarto', 'Villa María'],
  3: ['Rosario', 'Santa Fe Capital', 'Rafaela', 'Venado Tuerto'],
  4: ['Mendoza Capital', 'San Rafael', 'Godoy Cruz', 'Maipú'],
  5: ['San Miguel de Tucumán', 'Yerba Buena', 'Tafí Viejo', 'Concepción']
};

// ============ PACIENTES ROUTES ============

app.get('/api/pacientes', (req, res) => {
  res.json(pacientes);
});

app.get('/api/pacientes/:id', (req, res) => {
  const paciente = pacientes.find(p => p.id === parseInt(req.params.id));
  if (paciente) {
    res.json(paciente);
  } else {
    res.status(404).json({ error: 'Paciente no encontrado' });
  }
});

app.post('/api/pacientes', (req, res) => {
  const nuevoPaciente = {
    id: pacientes.length > 0 ? Math.max(...pacientes.map(p => p.id)) + 1 : 1,
    ...req.body
  };
  pacientes.push(nuevoPaciente);
  res.status(201).json(nuevoPaciente);
});

app.put('/api/pacientes/:id', (req, res) => {
  const index = pacientes.findIndex(p => p.id === parseInt(req.params.id));
  if (index !== -1) {
    pacientes[index] = { ...pacientes[index], ...req.body, id: parseInt(req.params.id) };
    res.json(pacientes[index]);
  } else {
    res.status(404).json({ error: 'Paciente no encontrado' });
  }
});

app.delete('/api/pacientes/:id', (req, res) => {
  const index = pacientes.findIndex(p => p.id === parseInt(req.params.id));
  if (index !== -1) {
    pacientes.splice(index, 1);
    res.json({ message: 'Paciente eliminado' });
  } else {
    res.status(404).json({ error: 'Paciente no encontrado' });
  }
});

// ============ PROFESIONALES ROUTES ============

app.get('/api/profesionales', (req, res) => {
  res.json(profesionales);
});

app.get('/api/profesionales/:id', (req, res) => {
  const profesional = profesionales.find(p => p.id === parseInt(req.params.id));
  if (profesional) {
    res.json(profesional);
  } else {
    res.status(404).json({ error: 'Profesional no encontrado' });
  }
});

app.post('/api/profesionales', (req, res) => {
  const nuevoProfesional = {
    id: profesionales.length > 0 ? Math.max(...profesionales.map(p => p.id)) + 1 : 1,
    ...req.body
  };
  profesionales.push(nuevoProfesional);
  res.status(201).json(nuevoProfesional);
});

app.put('/api/profesionales/:id', (req, res) => {
  const index = profesionales.findIndex(p => p.id === parseInt(req.params.id));
  if (index !== -1) {
    profesionales[index] = { ...profesionales[index], ...req.body, id: parseInt(req.params.id) };
    res.json(profesionales[index]);
  } else {
    res.status(404).json({ error: 'Profesional no encontrado' });
  }
});

app.delete('/api/profesionales/:id', (req, res) => {
  const index = profesionales.findIndex(p => p.id === parseInt(req.params.id));
  if (index !== -1) {
    profesionales.splice(index, 1);
    res.json({ message: 'Profesional eliminado' });
  } else {
    res.status(404).json({ error: 'Profesional no encontrado' });
  }
});

// ============ ESPECIALIDADES ROUTES ============

app.get('/api/especialidades', (req, res) => {
  res.json(especialidades);
});

// ============ CATÁLOGOS ROUTES ============

app.get('/api/obras-sociales', (req, res) => {
  res.json(obrasSociales);
});

app.get('/api/provincias', (req, res) => {
  res.json(provincias);
});

app.get('/api/localidades/:provinciaId', (req, res) => {
  const localidadesProvincia = localidades[req.params.provinciaId] || [];
  res.json(localidadesProvincia);
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
