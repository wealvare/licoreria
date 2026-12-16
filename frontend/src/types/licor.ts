export type Licor = {
  id: number
  nombre: string
  categoria: string
  precio: number
  stock: number
}

export type LicorRequest = Omit<Licor, 'id'>
