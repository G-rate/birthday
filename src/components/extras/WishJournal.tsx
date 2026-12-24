import { useState } from 'react'
import { useExperience } from '../../context/Experience'

const KEY = 'birthday-private-wish'

export function WishJournal() {
  const { dict } = useExperience()
  const [value, setValue] = useState(() => localStorage.getItem(KEY) ?? '')
  const [saved, setSaved] = useState(() => Boolean(localStorage.getItem(KEY)))

  const save = () => {
    localStorage.setItem(KEY, value)
    setSaved(true)
  }

  const clear = () => {
    localStorage.removeItem(KEY)
    setValue('')
    setSaved(false)
  }

  return (
    <div className="glass-card mx-auto w-full max-w-lg rounded-3xl p-6 sm:p-8">
      <h3 className="font-display text-center text-2xl text-burgundy">{dict.extras.wishTitle}</h3>
      <textarea
        className="mt-5 min-h-28 w-full resize-y rounded-2xl border border-burgundy/15 bg-cream/80 px-4 py-3 text-burgundy outline-none focus:border-gold"
        placeholder={dict.extras.wishPlaceholder}
        value={value}
        onChange={(e) => {
          setValue(e.target.value)
          setSaved(false)
        }}
      />
      <div className="mt-4 flex flex-wrap justify-center gap-3">
        <button type="button" className="btn-gold" onClick={save} disabled={!value.trim()}>
          {dict.extras.wishSave}
        </button>
        {saved && (
          <button type="button" className="btn-ghost" onClick={clear}>
            {dict.extras.wishClear}
          </button>
        )}
      </div>
      {saved && <p className="mt-3 text-center text-xs text-burgundy/50">{dict.extras.wishSaved}</p>}
    </div>
  )
}
