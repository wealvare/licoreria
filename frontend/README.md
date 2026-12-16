# La Licorera frontend

Interfaz React + TypeScript creada con Vite y Bootstrap. Permite consultar el catálogo y crear productos.

## Ejecutar

1. Inicia SQL Server y el backend Spring Boot en `http://localhost:8080`.
2. Desde esta carpeta ejecuta:

   ```powershell
   npm install
   npm run dev
   ```

3. Abre la dirección que muestre Vite, normalmente `http://localhost:5173`.

Vite redirige las llamadas `/api/*` al backend en el puerto `8080`.

## Estructura

- `src/pages`: pantalla del catálogo y estado de la página.
- `src/components`: encabezado, hero, formulario, tabla y aviso de error.
- `src/services`: llamadas HTTP al backend.
- `src/types`: tipos TypeScript compartidos.
