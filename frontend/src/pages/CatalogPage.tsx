import { useEffect, useState } from 'react'
import { ErrorAlert } from '../components/ErrorAlert'
import { LicorForm } from '../components/LicorForm'
import { LicorTable } from '../components/LicorTable'
import { crearLicor, listarLicores } from '../services/licorService'
import type { Licor, LicorRequest } from '../types/licor'
import '../App.css'

export function CatalogPage() {
  const [licores, setLicores] = useState<Licor[]>([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  async function cargarLicores() {
    setLoading(true)
    setError('')
    try {
      setLicores(await listarLicores())
    } catch {
      setError('No pudimos conectar con el backend. Comprueba que Spring Boot esté ejecutándose.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    void cargarLicores()
  }, [])

  async function handleCreate(request: LicorRequest): Promise<boolean> {
    setSaving(true)
    setError('')
    try {
      const creado = await crearLicor(request)
      setLicores((actuales) => [creado, ...actuales])
      return true
    } catch (createError) {
      setError(createError instanceof Error ? createError.message : 'Ocurrió un error al guardar.')
      return false
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="app-shell">
      <nav className="navbar navbar-expand bg-white border-bottom py-3">
        <div className="container app-container">
          <a className="navbar-brand d-flex align-items-center gap-2 m-0" href="#inicio">
            <span className="brand-mark" aria-hidden="true">L</span>
            <span className="brand-name">La Licorera</span>
          </a>
          <span className="navbar-text small d-none d-sm-inline">Tu tienda de buenos momentos</span>
        </div>
      </nav>
      <main className="container app-container py-4 py-lg-5" id="inicio">
        <section className="hero-panel mb-4 mb-lg-5">
          <div className="hero-copy">
            <span className="eyebrow">SELECCIÓN DE LA CASA</span>
            <h1>Un brindis por<br />los buenos momentos.</h1>
            <p>Explora nuestro catálogo y encuentra tu próximo favorito.</p>
          </div>
          <div className="hero-stats" aria-label="Resumen del catálogo">
            <span className="stat-number">{licores.length.toString().padStart(2, '0')}</span>
            <span className="stat-label">productos<br />en catálogo</span>
          </div>
          <span className="hero-glass" aria-hidden="true">✦</span>
        </section>
        <ErrorAlert message={error} onRetry={() => void cargarLicores()} />

        <div className="row g-4 align-items-start">
          <LicorForm onCreate={handleCreate} saving={saving} />
          <LicorTable licores={licores} loading={loading} />
        </div>
      </main>

      <footer className="footer-bar">
        <div className="container app-container d-flex justify-content-between align-items-center gap-3">
          <span>La Licorera <span aria-hidden="true">·</span> Selección para compartir</span>
          <span className="footer-status"><span className="status-dot" /> Catálogo actualizado</span>
        </div>
      </footer>
    </div>
  )
}
