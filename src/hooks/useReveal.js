import { useEffect } from 'react'

// Fades in every element with the "reveal" class as it scrolls into view.
// Fail-safe: anything already scrolled past or on screen is shown on every
// scroll/resize, and everything is shown after a few seconds regardless, so
// content can never stay hidden (zoomed pages, very tall cards, odd browsers).
export default function useReveal() {
  useEffect(() => {
    const show = el => el.classList.add('in')
    const io = new IntersectionObserver(
      entries => entries.forEach(e => {
        if (e.isIntersecting) { show(e.target); io.unobserve(e.target) }
      }),
      { threshold: 0, rootMargin: '0px 0px -6% 0px' }
    )
    document.querySelectorAll('.reveal:not(.in)').forEach(el => io.observe(el))

    const sweep = () => {
      const h = window.innerHeight
      document.querySelectorAll('.reveal:not(.in)').forEach(el => {
        const r = el.getBoundingClientRect()
        if (r.top < h && (r.width || r.height)) show(el)
      })
    }
    let raf = 0
    const onScroll = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(sweep) }
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    sweep()
    const all = setTimeout(() => document.querySelectorAll('.reveal').forEach(show), 4000)

    return () => {
      io.disconnect()
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      cancelAnimationFrame(raf)
      clearTimeout(all)
    }
  }, [])
}
