import { useCallback } from 'react'

export interface CopyToClipboardHook {
  copyToClipboard: (code: string, variant: string) => Promise<void>
}

export function useCopyToClipboard(
  setCopiedCode: React.Dispatch<React.SetStateAction<string | null>>
): CopyToClipboardHook {
  const copyToClipboard = useCallback(
    async (code: string, variant: string) => {
      try {
        await navigator.clipboard.writeText(code)
        setCopiedCode(variant)
        setTimeout(() => setCopiedCode(null), 2000)
      } catch (err) {
        console.error('Failed to copy code:', err)
      }
    },
    [setCopiedCode]
  )

  return { copyToClipboard }
}
