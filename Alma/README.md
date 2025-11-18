# Turnify - Sistema de Gestión de Turnos

Sistema completo de gestión de turnos para centros de salud con funcionalidad de gestión de pacientes.

## 🚀 Tecnologías Utilizadas

### Backend
- Node.js
- Express
- CORS
- Base de datos en memoria (simulada)

### Frontend
- React 18
- React Router DOM
- Bootstrap 5
- Vite

## 📁 Estructura del Proyecto

\`\`\`
turnify/
├── backend/
│   ├── controllers/      # Controladores de la API
│   ├── routes/          # Rutas de la API
│   ├── db/              # Base de datos simulada
│   ├── server.js        # Servidor principal
│   └── package.json
│
└── frontend/
    ├── src/
    │   ├── componentes/  # Componentes reutilizables
    │   ├── pages/       # Páginas de la aplicación
    │   ├── services/    # Servicios de API
    │   ├── styles/      # Estilos CSS
    │   └── App.jsx      # Componente principal
    ├── index.html
    ├── vite.config.js
    └── package.json
\`\`\`

## 🛠️ Instalación y Configuración

### Backend

1. Navegar a la carpeta del backend:
\`\`\`bash
cd backend
\`\`\`

2. Instalar dependencias:
\`\`\`bash
npm install
\`\`\`

3. Crear archivo `.env` (opcional):
\`\`\`bash
cp .env.example .env
\`\`\`

4. Iniciar el servidor:
\`\`\`bash
npm run dev
\`\`\`

El backend estará corriendo en `http://localhost:5000`

### Frontend

1. Navegar a la carpeta del frontend:
\`\`\`bash
cd frontend
\`\`\`

2. Instalar dependencias:
\`\`\`bash
npm install
\`\`\`

3. Iniciar la aplicación:
\`\`\`bash
npm run dev
\`\`\`

El frontend estará corriendo en `http://localhost:3000`

## 📝 Funcionalidades

### Gestión de Pacientes
- ✅ Listar pacientes con búsqueda y filtros
- ✅ Registrar nuevos pacientes
- ✅ Editar información de pacientes
- ✅ Ver detalles completos de pacientes
- ✅ Validación de formularios
- ✅ Paginación de resultados

### Campos del Paciente
- Datos Personales: Nombre, Apellido, DNI, Email, Teléfono, Fecha de Nacimiento
- Dirección: Calle, Número, Piso, Departamento, Código Postal, Localidad, Provincia
- Obra Social: Selección de obra social

## 🔌 API Endpoints

### Pacientes
- `GET /api/pacientes` - Obtener todos los pacientes
- `GET /api/pacientes/:id` - Obtener un paciente por ID
- `POST /api/pacientes` - Crear un nuevo paciente
- `PUT /api/pacientes/:id` - Actualizar un paciente
- `DELETE /api/pacientes/:id` - Eliminar un paciente

### Obras Sociales
- `GET /api/obras-sociales` - Obtener todas las obras sociales

### Provincias
- `GET /api/provincias` - Obtener todas las provincias

### Localidades
- `GET /api/localidades/provincia/:provinciaId` - Obtener localidades por provincia

## 🎨 Características del Diseño

- Interfaz moderna con gradientes azul/morado
- Diseño responsive con Bootstrap 5
- Formularios con validación en tiempo real
- Modal para visualización de detalles
- Tarjetas semi-transparentes con sombras

## 🔄 Próximas Funcionalidades

- Gestión de profesionales
- Gestión de consultorios
- Sistema de turnos
- Sistema de autenticación
- Historial de pacientes

## 📄 Licencia

ISC

## 👨‍💻 Autor

Sistema desarrollado para gestión de turnos en centros de salud.
