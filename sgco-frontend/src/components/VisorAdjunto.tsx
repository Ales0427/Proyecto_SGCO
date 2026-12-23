import DOMPurify from 'dompurify'
import ReactMarkdown from 'react-markdown'
import type { AdjuntoDetalle } from '../types'

// Muestra un adjunto según su tipo
export default function VisorAdjunto({ adjunto }: { adjunto: AdjuntoDetalle }) {
  if (adjunto.tipo === 'md') {
    // react-markdown no ejecuta HTML incrustado, así que es seguro por defecto
    return (
      <div className="visor-md">
        <ReactMarkdown>{adjunto.contenido}</ReactMarkdown>
      </div>
    )
  }

  // HTML: se limpia con DOMPurify y además se aísla en un iframe sin permisos
  return (
    <iframe
      className="visor-html"
      title={adjunto.nombreArchivo}
      sandbox=""
      srcDoc={DOMPurify.sanitize(adjunto.contenido)}
    />
  )
}