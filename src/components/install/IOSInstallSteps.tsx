import React from 'react'
import { Share2, PlusSquare, Check } from 'lucide-react'

const steps = [
  { Icon: Share2,     label: 'Share',             detail: 'Open this page in Safari, then tap the Share icon in the toolbar.' },
  { Icon: PlusSquare, label: 'Add to Home Screen', detail: 'Scroll down the share sheet and tap "Add to Home Screen."' },
  { Icon: Check,      label: 'Add',                detail: 'Tap "Add" in the top-right corner — done.' },
]

export const IOSInstallSteps: React.FC = () => (
  <div>
    <p style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 16, lineHeight: 1.6 }}>
      iOS only allows installing from <strong>Safari</strong>. If you're in Chrome or another browser, open this page in Safari first.
    </p>
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      {steps.map(({ Icon, label, detail }) => (
        <div key={label} style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
          <div style={{ width: 32, height: 32, borderRadius: 9, background: 'var(--accent-green-dim)', border: '1px solid var(--accent-green-border)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <Icon size={15} color="var(--accent-green)" />
          </div>
          <div>
            <div style={{ fontSize: 13.5, fontWeight: 700, marginBottom: 3 }}>{label}</div>
            <div style={{ fontSize: 12.5, color: 'var(--text-muted)', lineHeight: 1.5 }}>{detail}</div>
          </div>
        </div>
      ))}
    </div>
  </div>
)
