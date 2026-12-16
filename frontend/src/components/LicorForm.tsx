import { useState } from 'react'
import type { FormEvent } from 'react'
import type { LicorRequest } from '../types/licor'

type LicorFormProps = {
  saving: boolean
  onCreate: (request: LicorRequest) => Promise<boolean>
}

export function LicorForm({ saving, onCreate }: LicorFormProps) {
  const [nombre, setNombre] = useState('')
  const [categoria, setCategoria] = useState('Ron')
  const [precio, setPrecio] = useState('')
  const [stock, setStock] = useState('')

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const created = await onCreate({
      nombre: nombre.trim(),
      categoria,
      precio: Number(precio),
      stock: Number(stock),
    })
    if (!created) return
    setNombre('')
    setCategoria('Ron')
    setPrecio('')
    setStock('')
  }

  return (
    <section className="col-12 col-lg-4" aria-labelledby="form-title">
      <div className="form-card">
        <div className="section-kicker">NUEVO INGRESO</div>
        <h2 id="form-title">Agregar producto</h2>
        <p className="section-description">Completa los datos para sumar un licor al catálogo.</p>

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label" htmlFor="nombre">Nombre del producto</label>
            <input autoComplete="off" className="form-control" id="nombre" maxLength={120}
              onChange={(event) => setNombre(event.target.value)} placeholder="Ej. Ron añejo" required value={nombre} />
          </div>

          <div className="mb-3">
            <label className="form-label" htmlFor="categoria">Categoría</label>
            <select className="form-select" id="categoria" onChange={(event) => setCategoria(event.target.value)} value={categoria}>
              <option>Ron</option><option>Whisky</option><option>Cerveza</option><option>Vino</option>
              <option>Vodka</option><option>Tequila</option><option>Otro</option>
            </select>
          </div>

          <div className="row g-3 mb-3">
            <div className="col-7">
              <label className="form-label" htmlFor="precio">Precio (USD)</label>
              <div className="input-group">
                <span className="input-group-text">$</span>
                <input className="form-control" id="precio" min="0.01" onChange={(event) => setPrecio(event.target.value)}
                  placeholder="0.00" required step="0.01" type="number" value={precio} />
              </div>
            </div>
            <div className="col-5">
              <label className="form-label" htmlFor="stock">Stock</label>
              <input className="form-control" id="stock" min="0" onChange={(event) => setStock(event.target.value)}
                placeholder="0" required step="1" type="number" value={stock} />
            </div>
          </div>

          <button className="btn btn-wine w-100" disabled={saving} type="submit">
            {saving ? 'Guardando…' : '＋  Agregar al catálogo'}
          </button>
        </form>
      </div>
    </section>
  )
}
