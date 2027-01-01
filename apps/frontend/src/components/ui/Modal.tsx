import { useEffect, useId, useRef, type ReactNode } from 'react'
import { X } from 'lucide-react'
import { usePublicTranslations } from '../../i18n/usePublicTranslations'

interface ModalProps {
  open: boolean
  onClose: () => void
  title: string
  children: ReactNode
  dismissible?: boolean
}

export default function Modal({ open, onClose, title, children, dismissible = true }: ModalProps) {
  const ref = useRef<HTMLDialogElement>(null)
  const titleId = useId()
  const { t } = usePublicTranslations()

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  }, [open])

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      onCancel={(e) => {
        if (!dismissible) e.preventDefault()
      }}
      onClose={() => {
        if (dismissible) onClose()
      }}
      onClick={(e) => {
        if (dismissible && e.target === ref.current) onClose()
      }}
      className="m-auto w-full max-w-md rounded-lg border border-border bg-surface p-0 text-text-primary backdrop:bg-black/40"
    >
      <div className="p-6">
        <div className="flex items-start justify-between gap-4">
          <h2 id={titleId} className="font-display text-lg font-semibold tracking-tight">
            {title}
          </h2>
          <button
            type="button"
            onClick={() => {
              if (dismissible) onClose()
            }}
            disabled={!dismissible}
            aria-label={t.a11y.close}
            className="text-text-secondary transition-colors hover:text-text-primary disabled:cursor-not-allowed disabled:opacity-40"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <div className="mt-4">{children}</div>
      </div>
    </dialog>
  )
}