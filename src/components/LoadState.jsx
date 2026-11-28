import { AlertCircle, LoaderCircle } from 'lucide-react'

export function LoadingState({ label = 'Finding the good stuff' }) {
  return (
    <div className="load-state" role="status">
      <LoaderCircle className="animate-spin" size={22} />
      <span>{label}</span>
    </div>
  )
}

export function ErrorState({ error }) {
  return (
    <div className="error-state" role="alert">
      <AlertCircle size={20} />
      <span>{error?.message || 'We could not load this just now. Please try again later.'}</span>
    </div>
  )
}
