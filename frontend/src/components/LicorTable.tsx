import type { Licor } from '../types/licor'

type LicorTableProps = {
  licores: Licor[]
  loading: boolean
}

export function LicorTable({ licores, loading }: LicorTableProps) {
  return (
    <section className="col-12 col-lg-8" aria-labelledby="catalog-title">
      <div className="catalog-heading d-flex align-items-end justify-content-between mb-3">
        <div>
          <div className="section-kicker">PARA CADA OCASIÓN</div>
          <h2 id="catalog-title">Nuestro catálogo</h2>
        </div>
        <span className="catalog-count">{licores.length} {licores.length === 1 ? 'producto' : 'productos'}</span>
      </div>

      <div className="catalog-card">
        {loading ? (
          <div className="catalog-state">
            <div className="spinner-border spinner-border-sm text-wine" role="status" />
            <span>Cargando catálogo…</span>
          </div>
        ) : licores.length === 0 ? (
          <div className="catalog-state empty-state">
            <span className="empty-icon" aria-hidden="true">◇</span>
            <strong>Aún no hay productos</strong>
            <span>Agrega el primero con el formulario.</span>
          </div>
        ) : (
          <div className="table-responsive">
            <table className="table align-middle mb-0">
              <thead>
                <tr>
                  <th scope="col">Producto</th><th scope="col">Categoría</th>
                  <th className="text-end" scope="col">Precio</th><th className="text-end" scope="col">Stock</th>
                </tr>
              </thead>
              <tbody>
                {licores.map((licor) => (
                  <tr key={licor.id}>
                    <td>
                      <div className="product-name">{licor.nombre}</div>
                      <div className="product-sku">LIC-{String(licor.id).padStart(4, '0')}</div>
                    </td>
                    <td><span className="category-pill">{licor.categoria}</span></td>
                    <td className="text-end price-cell">${Number(licor.precio).toFixed(2)}</td>
                    <td className="text-end">
                      <span className={`stock-pill ${licor.stock === 0 ? 'stock-empty' : ''}`}>{licor.stock} un.</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
      <p className="catalog-note">Precios en dólares estadounidenses · Stock disponible en unidades</p>
    </section>
  )
}
