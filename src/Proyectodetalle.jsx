import { useParams, useNavigate } from "react-router-dom"

function ProyectoDetalle() {
  const { codigo } = useParams()    
  const navigate = useNavigate()

  return (
    <div>
      <h1>Detalle del Proyecto</h1>
      <p>Código del proyecto: <strong>{codigo}</strong></p>
      <button onClick={() => navigate("/portafolio")}>
        ← Volver al Portafolio
      </button>
    </div>
  )
}

export default ProyectoDetalle