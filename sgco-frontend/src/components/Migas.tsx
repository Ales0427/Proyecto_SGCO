import { Link } from 'react-router-dom'
 
export interface Miga {
  texto: string
  a?: string
}
 
// Ruta de navegación: Aplicaciones › REA › Pagos
export default function Migas({ items }: { items: Miga[] }) {
  return (
    <nav className="migas">
      {items.map((miga, i) => (
        <span key={i}>
          {i > 0 && ' › '}
          {miga.a ? <Link to={miga.a}>{miga.texto}</Link> : miga.texto}
        </span>
      ))}
    </nav>
  )
}
 