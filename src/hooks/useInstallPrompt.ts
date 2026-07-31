import { useEffect, useState } from 'react'

type Platform = 'ios' | 'android' | 'desktop' | 'other'

// Not yet in TS's default DOM lib, hence the manual type.
interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>
}

function detectPlatform(): Platform {
  const ua = navigator.userAgent
  if (/iphone|ipad|ipod/i.test(ua)) return 'ios'
  if (/android/i.test(ua)) return 'android'
  if (/macintosh|windows|linux/i.test(ua)) return 'desktop'
  return 'other'
}

function detectStandalone(): boolean {
  return (
    window.matchMedia('(display-mode: standalone)').matches ||
    // iOS Safari's own (non-standard) flag for "already installed"
    (navigator as any).standalone === true
  )
}

/**
 * Surfaces whether/how this device can install TrackStar as a PWA.
 *
 * Android/Chrome/Edge/desktop: fires `beforeinstallprompt` — we capture it
 * and expose `promptInstall()` so a button can trigger the native install
 * dialog directly.
 *
 * iOS Safari: there is no install-prompt API at all (Apple doesn't expose
 * one). The only path is the user manually using Share -> Add to Home
 * Screen, so `platform === 'ios'` is used to show instructions instead.
 */
export function useInstallPrompt() {
  const [deferredEvent, setDeferredEvent] = useState<BeforeInstallPromptEvent | null>(null)
  const [isStandalone, setIsStandalone] = useState(detectStandalone())
  const [platform] = useState<Platform>(detectPlatform())

  useEffect(() => {
    function handleBeforeInstall(e: Event) {
      e.preventDefault()
      setDeferredEvent(e as BeforeInstallPromptEvent)
    }
    function handleInstalled() {
      setDeferredEvent(null)
      setIsStandalone(true)
    }
    window.addEventListener('beforeinstallprompt', handleBeforeInstall)
    window.addEventListener('appinstalled', handleInstalled)
    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstall)
      window.removeEventListener('appinstalled', handleInstalled)
    }
  }, [])

  async function promptInstall(): Promise<boolean> {
    if (!deferredEvent) return false
    await deferredEvent.prompt()
    const choice = await deferredEvent.userChoice
    setDeferredEvent(null)
    return choice.outcome === 'accepted'
  }

  return {
    platform,
    isStandalone,
    canPromptInstall: Boolean(deferredEvent),
    promptInstall,
  }
}
