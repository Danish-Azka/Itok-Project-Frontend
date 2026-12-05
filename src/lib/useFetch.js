import { useCallback, useEffect, useState } from 'react'
import { api } from './api'

// Ambil data GET beserta status loading dan error
export default function useFetch(path) {
  const [state, setState] = useState({ data: null, loading: true, error: '' })
  const load = useCallback(() => {
    setState({ data: null, loading: true, error: '' })
    api.get(path)
      .then(data => setState({ data, loading: false, error: '' }))
      .catch(err => setState({ data: null, loading: false, error: err.message }))
  }, [path])
  useEffect(() => { load() }, [load])
  return { ...state, reload: load }
}
