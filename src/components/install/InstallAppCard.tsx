import React, { useState } from 'react'
import { Smartphone, CheckCircle } from 'lucide-react'
import { useInstallPrompt } from '@/hooks/useInstallPrompt'
import { NeonButton } from '@/components/shared/NeonButton'
import { Modal } from '@/modals/Modal'
import { IOSInstallSteps } from '@/components/install/IOSInstallSteps'

export const InstallAppCard: React.FC = () => {
  const { platform, isStandalone, canPromptInstall, promptInstall } = useInstallPrompt()
  const [showIOSSteps, setShowIOSSteps] = useState(false)

  if (isStandalone) {
    return (
      <div style={{ padding: '12px 16px', display: 'flex', alignItems: 'center', gap: 10 }}>
        <CheckCircle size={16} color="var(--accent-green)" />
        <p style={{ fontSize: 13, color: 'var(--accent-green-text)', margin: 0 }}>
          You're using the installed app.
        </p>
      </div>
    )
  }

  return (
    <div style={{ padding: '14px 16px' }}>
      <p style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 10, lineHeight: 1.6 }}>
        Add TrackStar to your home screen — opens full-screen, works offline, no app store needed.
      </p>
      {platform === 'ios' && (
        <>
          <NeonButton variant="outline" size="sm" onClick={() => setShowIOSSteps(true)}>
            <Smartphone size={13} style={{ marginRight: 6 }} /> Show iPhone install steps
          </NeonButton>
          <Modal open={showIOSSteps} onClose={() => setShowIOSSteps(false)} title="Install on iPhone" maxWidth={380}>
            <IOSInstallSteps />
          </Modal>
        </>
      )}
      {platform !== 'ios' && canPromptInstall && (
        <NeonButton variant="outline" size="sm" onClick={promptInstall}>
          <Smartphone size={13} style={{ marginRight: 6 }} /> Install on this device
        </NeonButton>
      )}
      {platform !== 'ios' && !canPromptInstall && (
        <p style={{ fontSize: 12.5, color: 'var(--text-muted)' }}>
          Open this page in Chrome or Edge, then use the browser menu to find "Install app" or "Add to Home screen."
        </p>
      )}
    </div>
  )
}
