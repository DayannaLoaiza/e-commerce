import { useEffect, useState } from 'react'

interface UseFetchResult<T> {
  data: T | null
  loading: boolean
  error: string | null
}

/**
 * Hook generico de data fetching con AbortController.
 * Cancela la peticion automaticamente al desmontar o cambiar dependencias.
 */
export const useFetch = <T>(
  asyncFn: (signal: AbortSignal) => Promise<T>,
  deps: React.DependencyList = []
): UseFetchResult<T> => {
  const [data, setData] = useState<T | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const controller = new AbortController()

    setLoading(true)
    setError(null)

    asyncFn(controller.signal)
      .then((result) => {
        setData(result)
      })
      .catch((err: Error) => {
        // No reportar errores de cancelacion (AbortController)
        if (err.name !== 'AbortError') {
          setError(err.message)
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      })

    return () => controller.abort()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)

  return { data, loading, error }
}
