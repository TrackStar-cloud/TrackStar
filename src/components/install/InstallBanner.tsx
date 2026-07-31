import React, { useState } from 'react'
import { Smartphone, X } from 'lucide-react'
import { useInstallPrompt } from '@/hooks/useInstallPrompt'
import { NeonButton } from '@/components/shared/NeonButton'
import { Modal } from '@/modals/Modal'
import { IOSInstallSteps } from '@/components/install/IOSInstallSteps'

const DISMISS_KEY = 'trackstar-install-banner-dismissed'

export const InstallBanner: React.FC = () => {
  const { platform, isStandalone, canPromptInstall, promptInstall } = useInstallPrompt()
  const [dismissed, setDismissed] = useState(() => localStorage.getItem(DISMISS_KEY) === 'true')
  const [showIOSSteps, setShowIOSSteps] = useState(false)

  const hasSomethingToOffer = platform === 'ios' || canPromptInstall
  if (isStandalone || dismissed || !hasSomethingToOffer) return null

  function dismiss() {
    localStorage.setItem(DISMISS_KEY, 'true')
    setDismissed(true)
  }

  return (
    <>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 14px', background: 'var(--accent-green-dim)', borderBottom: '1px solid var(--accent-green-border)', flexShrink: 0 }}>
        <Smartphone size={15} color="var(--accent-green)" style={{ flexShrink: 0 }} />
        <span style={{ flex: 1, color: 'var(--text-secondary)', fontSize: 12.5 }}>
          Install TrackStar on your home screen for offline access.
        </span>
        {platform === 'ios' ? (
          <NeonButton variant="primary" size="xs" onClick={() => setShowIOSSteps(true)}>How?</NeonButton>
        ) : (
          <NeonButton variant="primary" size="xs" onClick={promptInstall}>Install</NeonButton>
        )}
        <button onClick={dismiss} aria-label="Dismiss" style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', display: 'flex', alignItems: 'center', padding: 2 }}>
          <X size={14} />
        </button>
      </div>
      <Modal open={showIOSSteps} onClose={() => setShowIOSSteps(false)} title="Install on iPhone" maxWidth={380}>
        <IOSInstallSteps />
      </Modal>
    </>
  )
}
