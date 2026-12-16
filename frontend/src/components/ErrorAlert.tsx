type ErrorAlertProps = {
  message: string
  onRetry: () => void
}

export function ErrorAlert({ message, onRetry }: ErrorAlertProps) {
  if (!message) return null

  return (
    <div className="alert alert-danger d-flex align-items-center justify-content-between gap-3" role="alert">
      <span>{message}</span>
      <button className="btn btn-sm btn-outline-danger flex-shrink-0" onClick={onRetry} type="button">
        Reintentar
      </button>
    </div>
  )
}
