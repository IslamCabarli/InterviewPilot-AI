import { motion } from 'framer-motion'
import { useAppTranslations } from '../i18n/useAppTranslations'
import { cn } from '../lib/cn'

interface ChatBubbleProps {
  role: 'ai' | 'user'
  content: string
  streaming?: boolean
}

interface MessagePart {
  type: 'text' | 'code'
  content: string
  lang?: string
}

function parseMessageParts(content: string): MessagePart[] {
  const parts: MessagePart[] = []
  const regex = /```([a-zA-Z0-9_+-]*)\n([\s\S]*?)```/g
  let lastIndex = 0
  let match: RegExpExecArray | null

  while ((match = regex.exec(content)) !== null) {
    if (match.index > lastIndex) {
      parts.push({ type: 'text', content: content.slice(lastIndex, match.index) })
    }
    parts.push({ type: 'code', lang: match[1] || 'code', content: match[2].replace(/\n$/, '') })
    lastIndex = match.index + match[0].length
  }

  if (lastIndex < content.length) {
    parts.push({ type: 'text', content: content.slice(lastIndex) })
  }

  return parts.length > 0 ? parts : [{ type: 'text', content }]
}

export default function ChatBubble({ role, content, streaming = false }: ChatBubbleProps) {
  const { t } = useAppTranslations()
  const isAi = role === 'ai'
  const parts = parseMessageParts(content)

  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
      className={cn('flex w-full', isAi ? 'justify-start' : 'justify-end')}
    >
      <div
        className={cn(
          'min-w-0 max-w-[90%] break-words rounded-lg px-4 py-3 text-sm leading-relaxed sm:max-w-[78%]',
          isAi
            ? 'border border-border bg-surface text-text-primary'
            : 'bg-accent text-accent-foreground',
        )}
      >
        <p
          className={cn(
            'mb-1 text-[11px] font-medium uppercase tracking-wide',
            isAi ? 'text-text-secondary' : 'opacity-90',
          )}
        >
          {isAi ? t.interview.chatInterviewer : t.interview.chatYou}
        </p>
        <div className="space-y-2">
          {parts.map((part, index) =>
            part.type === 'code' ? (
              <div
                key={index}
                className="max-w-full overflow-x-auto rounded-md border border-border/60 bg-[#0e0f12] text-[#ececee]"
              >
                <div className="border-b border-white/10 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-[#9a9ea6]">
                  {part.lang}
                </div>
                <pre className="p-3 font-mono text-xs leading-relaxed">
                  <code>{part.content}</code>
                </pre>
              </div>
            ) : (
              <p key={index} className="whitespace-pre-wrap break-words">
                {part.content}
                {streaming && index === parts.length - 1 && (
                  <span
                    aria-hidden
                    className="ml-0.5 inline-block h-4 w-0.5 translate-y-0.5 animate-pulse bg-accent motion-reduce:animate-none"
                  />
                )}
              </p>
            ),
          )}
        </div>
      </div>
    </motion.div>
  )
}