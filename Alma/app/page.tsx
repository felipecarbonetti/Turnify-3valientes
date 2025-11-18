export default function Page() {
  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      padding: '3rem 1rem' }}> 
      
      
      <div style={{
        maxWidth: '900px',
        margin: '0 auto',
        background: 'white',
        borderRadius: '15px',
        padding: '3rem',
        boxShadow: '0 10px 40px rgba(0,0,0,0.2)' }}>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem', color: '#667eea' }}>
          🏥 Turnify - Sistema de Gestión de Pacientes
        </h1>
        
        <div style={{ 
          background: '#fff3cd', 
          border: '1px solid #ffc107',
          borderRadius: '8px',
          padding: '1rem',
          marginBottom: '2rem'
        }}>
          <strong>⚠️ Importante:</strong> Este proyecto tiene backend y frontend separados. 
          Debes descargarlo y ejecutarlo en tu computadora.
        </div>

        <h2 style={{ color: '#764ba2', marginTop: '2rem' }}>📦 Cómo descargar el proyecto</h2>
        <ol style={{ lineHeight: '2' }}>
          <li>Haz clic en los <strong>3 puntos</strong> en la esquina superior derecha</li>
          <li>Selecciona <strong>"Download ZIP"</strong></li>
          <li>Descomprime el archivo en tu computadora</li>
        </ol>

        <h2 style={{ color: '#764ba2', marginTop: '2rem' }}>🚀 Instalación y Ejecución</h2>
        
        <h3 style={{ marginTop: '1.5rem' }}>1. Backend (Node.js + Express)</h3>
        <pre style={{ 
          background: '#f5f5f5', 
          padding: '1rem', 
          borderRadius: '5px',
          overflow: 'auto'
        }}>

        </pre>
        <p>El backend correrá en: <code>http://localhost:3001</code></p>

        <h3 style={{ marginTop: '1.5rem' }}>2. Frontend (React + Vite)</h3>
        <pre style={{ 
          background: '#f5f5f5', 
          padding: '1rem', 
          borderRadius: '5px',
          overflow: 'auto'
        }}>

        </pre>
        <p>El frontend correrá en: <code>http://localhost:5173</code></p>

        <h2 style={{ color: '#764ba2', marginTop: '2rem' }}>📁 Estructura del Proyecto</h2>
        <pre style={{ 
          background: '#f5f5f5', 
          padding: '1rem', 
          borderRadius: '5px',
          overflow: 'auto',
          fontSize: '0.9rem'
        }}>
        </pre>

        <h2 style={{ color: '#764ba2', marginTop: '2rem' }}>✅ Funcionalidades Incluidas</h2>
        <ul style={{ lineHeight: '1.8' }}>
          <li>✓ Registrar pacientes con datos completos</li>
          <li>✓ Listar y buscar pacientes (por nombre, apellido o DNI)</li>
          <li>✓ Editar información de pacientes</li>
          <li>✓ Eliminar pacientes</li>
          <li>✓ Ver detalles completos en modal</li>
          <li>✓ Selección de obra social</li>
          <li>✓ Provincias y localidades dinámicas</li>
          <li>✓ Base de datos en memoria (fácil de migrar a SQL)</li>
        </ul>

        <h2 style={{ color: '#764ba2', marginTop: '2rem' }}>🔧 Requisitos</h2>
        <ul style={{ lineHeight: '1.8' }}>
          <li>Node.js 16+ instalado</li>
          <li>npm o yarn</li>
          <li>Dos terminales abiertas (una para backend, otra para frontend)</li>
        </ul>

        <div style={{ 
          background: '#d1ecf1', 
          border: '1px solid #0c5460',
          borderRadius: '8px',
          padding: '1.5rem',
          marginTop: '2rem'
        }}>
          <h3 style={{ marginTop: 0, color: '#0c5460' }}>💡 Próximos Pasos</h3>
          <p style={{ margin: '0.5rem 0' }}>
            Una vez que tengas el sistema funcionando, podrás agregar:
          </p>
          <ul style={{ marginBottom: 0 }}>
            <li>Módulo de Profesionales</li>
            <li>Módulo de Consultorios</li>
            <li>Módulo de Turnos</li>
            <li>Base de datos real (MySQL, PostgreSQL, MongoDB)</li>
          </ul>
        </div>

        <div style={{ 
          textAlign: 'center',
          marginTop: '3rem',
          padding: '2rem',
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          borderRadius: '10px',
          color: 'white'
        }}>
          <h2 style={{ margin: '0 0 1rem 0' }}>¿Listo para empezar?</h2>
          <p style={{ margin: 0, fontSize: '1.1rem' }}>
            Descarga el proyecto usando el botón de los 3 puntos ↗️
          </p>
        </div>
      </div>
    </div>
  )
}
