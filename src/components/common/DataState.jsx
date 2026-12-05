// Tampilan loading, error, dan data kosong yang dipakai bersama
export default function DataState({ loading, error, empty, emptyText, onRetry, light }) {
  const tone = light ? 'text-black/55' : 'text-white/50'
  if (loading) return <p role="status" className={`py-16 text-center text-sm ${tone}`}>Loading...</p>
  if (error) return <div role="alert" className={`py-16 text-center text-sm ${tone}`}><p>{error}</p><button onClick={onRetry} className="mt-4 text-[10px] uppercase tracking-widest underline underline-offset-4">Try again</button></div>
  if (empty) return <p className={`py-16 text-center text-sm ${tone}`}>{emptyText}</p>
  return null
}
