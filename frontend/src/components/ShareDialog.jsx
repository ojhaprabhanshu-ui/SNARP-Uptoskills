import { useState } from 'react'
import { Check, Copy, ShareNetwork, X } from '@phosphor-icons/react'
import { Overlay } from './Overlay'

export default function ShareDialog({ title, url, description, onClose }) {
  const [notice, setNotice] = useState('')
  const [busy, setBusy] = useState(false)

  const copy = async () => {
    setBusy(true)
    setNotice('')
    try {
      await navigator.clipboard.writeText(url)
      setNotice('Link copied.')
    } catch {
      setNotice('Could not copy the link.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <Overlay className="docs-dialog share-dialog" labelledBy="share-dialog-title" onClose={onClose}>
      <header className="docs-dialog-head">
        <h2 id="share-dialog-title"><ShareNetwork size={20} /> Share</h2>
        <button type="button" className="icon-btn" onClick={onClose} aria-label="Close share dialog"><X size={18} /></button>
      </header>
      <div className="docs-dialog-body">
        <strong className="share-dialog-title">{title}</strong>
        {description && <p className="muted-sm">{description}</p>}
        <label className="share-dialog-link">
          <span className="sr-only">Share link</span>
          <input value={url} readOnly onFocus={(event) => event.target.select()} />
        </label>
        {notice && <p className={notice === 'Link copied.' ? 'docs-notice' : 'field-error'} role={notice === 'Link copied.' ? 'status' : 'alert'}>
          {notice === 'Link copied.' && <Check size={15} weight="bold" />} {notice}
        </p>}
      </div>
      <footer className="docs-dialog-foot">
        <button type="button" className="btn btn-ghost" onClick={onClose}>Close</button>
        <button type="button" className="btn btn-primary" onClick={copy} disabled={busy}><Copy size={16} /> {busy ? 'Copying…' : 'Copy link'}</button>
      </footer>
    </Overlay>
  )
}
