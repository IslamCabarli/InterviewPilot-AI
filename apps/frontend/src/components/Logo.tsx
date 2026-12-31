import { Link } from 'react-router'
import logoMark from '../assets/logo.png'
import { cn } from '../lib/cn'

export default function Logo({ className }: { className?: string }) {
  return (
    <Link
      to="/"
      aria-label="InterviewPilot AI"
      title="InterviewPilot AI"
      className={cn(
        'group inline-flex shrink-0 items-center justify-center rounded-xl',
        'focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent',
        className,
      )}
    >
      <img
        src={logoMark}
        alt=""
        aria-hidden="true"
        width={36}
        height={36}
        decoding="async"
        className="h-9 w-9 rounded-xl object-cover ring-1 ring-border/80 shadow-xs transition-transform duration-200 group-hover:scale-[1.04] group-hover:ring-accent/60 dark:ring-white/10"
      />
    </Link>
  )
}