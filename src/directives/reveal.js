const reveal = {
  mounted(element) {
    element.classList.add('reveal')

    if (!('IntersectionObserver' in window)) {
      element.classList.add('is-visible')
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        entry.target.classList.add('is-visible')
        observer.unobserve(entry.target)
      },
      { threshold: 0.14 },
    )

    observer.observe(element)
    element._revealObserver = observer
  },
  unmounted(element) {
    element._revealObserver?.disconnect()
  },
}

export default reveal
