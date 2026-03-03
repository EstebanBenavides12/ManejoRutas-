import { Link } from "react-router-dom"

function Portafolio() {
  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h1>Portafolio</h1>

      <p>Lista de proyectos:</p>

      <Link to="/proyectos/001">Proyecto 001</Link>
      <br />
      <Link to="/proyectos/002">Proyecto 002</Link>
    </div>
  )
}

export default Portafolio