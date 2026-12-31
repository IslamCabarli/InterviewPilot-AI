import { useState, type DragEvent } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { FileText, Loader2, Trash2, Upload } from 'lucide-react'
import { deleteCv, getCvStatus, uploadCv } from '../api/cv'
import { useAuth } from '../auth/useAuth'
import { PageContainer, PageHeader } from '../components/shell/Page'
import { Badge, Button, Card, Eyebrow, Modal, Skeleton } from '../components/ui'
import { cn } from '../lib/cn'
import { getApiErrorMessage } from '../lib/errors'
import { getInitials } from '../lib/initials'
import { toast } from '../lib/toast'
import { formatDate } from '../lib/dates'
import { useAppTranslations } from '../i18n/useAppTranslations'

const MAX_CV_BYTES = 5 * 1024 * 1024

function isPdf(file: File) {
  return file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf')
}

export default function Profile() {
  const { user } = useAuth()
  const { locale, t } = useAppTranslations()
  const queryClient = useQueryClient()
  const [isDragging, setIsDragging] = useState(false)
  const [confirmOpen, setConfirmOpen] = useState(false)

  const { data: cv, isLoading } = useQuery({ queryKey: ['cv-status'], queryFn: getCvStatus })
  const uploadedOn = formatDate(cv?.uploadedAt, { year: true, locale })

  const uploadMutation = useMutation({
    mutationFn: (file: File) => uploadCv(file),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ['cv-status'] })
      toast.success(t.profile.toastUploaded)
    },
    onError: (error) => {
      toast.error(getApiErrorMessage(error, t.profile.toastUploadError))
    },
  })

  const deleteMutation = useMutation({
    mutationFn: () => deleteCv(),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ['cv-status'] })
      setConfirmOpen(false)
      toast.success(t.profile.toastDeleted)
    },
    onError: (error) => {
      toast.error(getApiErrorMessage(error, t.profile.toastDeleteError))
    },
  })

  const handleFile = (file: File | undefined) => {
    if (!file) return

    if (!isPdf(file)) {
      toast.error(t.profile.toastPdfOnly)
      return
    }
    if (file.size > MAX_CV_BYTES) {
      toast.error(t.profile.toastTooLarge)
      return
    }

    uploadMutation.mutate(file)
  }

  const handleDrop = (event: DragEvent<HTMLLabelElement>) => {
    event.preventDefault()
    setIsDragging(false)
    handleFile(event.dataTransfer.files?.[0])
  }

  const uploading = uploadMutation.isPending

  return (
    <PageContainer size="sm">
      <PageHeader title={t.profile.title} description={t.profile.description} />

      <div className="mt-8 space-y-6">
        <Card className="flex items-center gap-4">
          <div
            aria-hidden
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-border bg-surface-muted font-display text-base font-semibold"
          >
            {getInitials(user?.name)}
          </div>
          <div className="min-w-0">
            <p className="truncate text-sm font-medium">{user?.name}</p>
            <p className="mt-0.5 truncate text-sm text-text-secondary">{user?.email}</p>
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between gap-3">
            <Eyebrow>{t.profile.cvEyebrow}</Eyebrow>
            {cv?.hasCv && <Badge tone="positive">{t.profile.cvActive}</Badge>}
          </div>
          <p className="mt-2 text-sm text-text-secondary">{t.profile.cvIntro}</p>

          {isLoading ? (
            <Skeleton className="mt-4 h-14 w-full" />
          ) : (
            cv?.hasCv && (
              <div className="mt-4 flex items-center justify-between gap-3 rounded-md border border-border bg-surface-muted px-4 py-3">
                <div className="flex min-w-0 items-center gap-3">
                  <FileText className="h-4 w-4 shrink-0 text-accent" aria-hidden />
                  <div className="min-w-0">
                    <p className="text-sm font-medium">{t.profile.cvUploaded}</p>
                    <p className="truncate text-xs text-text-secondary">
                      {uploadedOn ? t.profile.cvUploadedDate(uploadedOn) : t.profile.cvReadyFallback}
                    </p>
                  </div>
                </div>
                <Button variant="ghost" size="sm" onClick={() => setConfirmOpen(true)}>
                  <Trash2 className="h-4 w-4" aria-hidden />
                  {t.common.delete}
                </Button>
              </div>
            )
          )}

          <label
            onDragOver={(event) => {
              event.preventDefault()
              setIsDragging(true)
            }}
            onDragLeave={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setIsDragging(false)
            }}
            onDrop={handleDrop}
            className={cn(
              'mt-4 flex cursor-pointer flex-col items-center justify-center gap-2 rounded-md border border-dashed px-4 py-10 text-center transition-colors',
              'has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-accent',
              isDragging ? 'border-accent bg-accent/5' : 'border-border hover:border-accent/50',
              uploading && 'pointer-events-none opacity-60',
            )}
          >
            <input
              type="file"
              accept="application/pdf,.pdf"
              aria-label={t.profile.cvFileAria}
              className="sr-only"
              disabled={uploading}
              onChange={(event) => {
                handleFile(event.target.files?.[0])
                event.target.value = ''
              }}
            />
            {uploading ? (
              <Loader2 className="h-5 w-5 animate-spin text-text-secondary" aria-hidden />
            ) : (
              <Upload className="h-5 w-5 text-text-secondary" aria-hidden />
            )}
            <span className="text-sm font-medium">
              {uploading
                ? t.profile.uploading
                : cv?.hasCv
                  ? t.profile.replacePdf
                  : t.profile.dragPdf}
            </span>
            <span className="text-xs text-text-secondary">{t.profile.dragPdfHint}</span>
          </label>
        </Card>
      </div>

      <Modal open={confirmOpen} onClose={() => setConfirmOpen(false)} title={t.profile.deleteModalTitle}>
        <p className="text-sm leading-relaxed text-text-secondary">{t.profile.deleteModalBody}</p>
        <div className="mt-6 flex justify-end gap-2">
          <Button variant="ghost" onClick={() => setConfirmOpen(false)} disabled={deleteMutation.isPending}>
            {t.common.cancel}
          </Button>
          <Button variant="danger" onClick={() => deleteMutation.mutate()} loading={deleteMutation.isPending}>
            {t.common.delete}
          </Button>
        </div>
      </Modal>
    </PageContainer>
  )
}