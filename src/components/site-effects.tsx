'use client'

import { useEffect } from 'react'
import { subscribeToConsent, track } from '@/lib/analytics'
import { trackingEnabled } from '@/lib/site'

export function SiteEffects() {
  useEffect(() => {
    const motion = matchMedia('(prefers-reduced-motion: no-preference)')
    const pointer = matchMedia('(hover: hover) and (pointer: fine)')
    const lowPower = navigator.hardwareConcurrency > 0 && navigator.hardwareConcurrency <= 2
    const canAnimate = motion.matches && !lowPower
    const orbit = document.querySelector<HTMLElement>('[data-orbit]')
    if (lowPower) orbit?.setAttribute('data-motion-lite', '')
    const reveal = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue
        target.classList.add('reveal-in')
        reveal.unobserve(target)
      }
    }, { threshold: 0.12 })

    if (canAnimate) {
      for (const element of document.querySelectorAll('[data-reveal]')) {
        if (element.getBoundingClientRect().top < innerHeight) continue
        element.classList.add('reveal-pending')
        reveal.observe(element)
      }
    }

    function move(event: PointerEvent) {
      if (!orbit || !pointer.matches || !motion.matches) return
      const bounds = orbit.getBoundingClientRect()
      orbit.style.setProperty('--orbit-x', `${((event.clientX - bounds.left) / bounds.width - 0.5) * 19}px`)
      orbit.style.setProperty('--orbit-y', `${((event.clientY - bounds.top) / bounds.height - 0.5) * 19}px`)
    }

    function reset() {
      orbit?.style.removeProperty('--orbit-x')
      orbit?.style.removeProperty('--orbit-y')
    }

    if (canAnimate && pointer.matches) {
      orbit?.addEventListener('pointermove', move)
      orbit?.addEventListener('pointerleave', reset)
    }

    const depth = [25, 50, 75, 90]
    const offer = document.getElementById('oferta')
    let frame = 0

    function measure() {
      frame = 0
      const distance = document.documentElement.scrollHeight - innerHeight
      if (distance <= 0) return
      const progress = Math.max(0, scrollY) / distance * 100
      for (const threshold of depth) {
        if (progress >= threshold) track('scroll_depth', { percent_scrolled: threshold }, `scroll-${threshold}`)
      }
    }

    function onScroll() {
      if (!frame) frame = window.requestAnimationFrame(measure)
    }

    function viewOffer() {
      track('view_item', {}, 'view-content')
      track('offer_view', {}, 'view-offer')
    }

    function pageView() {
      track('page_view', { page_location: location.origin + location.pathname, page_title: document.title }, 'page-view')
      const rect = offer?.getBoundingClientRect()
      if (rect && rect.top < innerHeight && rect.bottom > 0) viewOffer()
      onScroll()
    }

    const offerObserver = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) viewOffer()
    }, { threshold: 0.3 })

    let unsubscribe = () => {}
    if (trackingEnabled) {
      if (offer) offerObserver.observe(offer)
      window.addEventListener('scroll', onScroll, { passive: true })
      unsubscribe = subscribeToConsent(pageView)
      pageView()
    }
    return () => {
      reveal.disconnect()
      for (const element of document.querySelectorAll('.reveal-pending')) element.classList.remove('reveal-pending', 'reveal-in')
      orbit?.removeEventListener('pointermove', move)
      orbit?.removeEventListener('pointerleave', reset)
      reset()
      offerObserver.disconnect()
      window.removeEventListener('scroll', onScroll)
      if (frame) window.cancelAnimationFrame(frame)
      unsubscribe()
    }
  }, [])

  return null
}
