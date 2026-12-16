import type { Licor, LicorRequest } from '../types/licor'

const API_URL = '/api/licores'

export async function listarLicores(): Promise<Licor[]> {
  const response = await fetch(API_URL)
  if (!response.ok) throw new Error('No se pudo cargar el catálogo.')
  return (await response.json()) as Licor[]
}

export async function crearLicor(request: LicorRequest): Promise<Licor> {
  const response = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(request),
  })

  if (!response.ok) {
    const detail = await response.text()
    throw new Error(detail || 'No se pudo guardar el producto.')
  }

  return (await response.json()) as Licor
}
