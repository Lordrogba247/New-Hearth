import { useEffect, useState } from 'react'
import './Gallery.css'

// Simple click-to-enlarge lightbox built with plain React state and CSS —
// no external lightbox library. `items` is [{ src, alt, category }].
export default function Gallery({ items }) {
  const [activeIndex, setActiveIndex] = useState(null)
  const isOpen = activeIndex !== null

  const close = () => setActiveIndex(null)
  const showPrev = () => setActiveIndex((i) => (i - 1 + items.length) % items.length)
  const showNext = () => setActiveIndex((i) => (i + 1) % items.length)

  // Keyboard support: Escape closes, arrow keys navigate.
  useEffect(() => {
    if (!isOpen) return undefined

    const onKeyDown = (event) => {
      if (event.key === 'Escape') close()
      if (event.key === 'ArrowLeft') showPrev()
      if (event.key === 'ArrowRight') showNext()
    }

    document.addEventListener('keydown', onKeyDown)
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = ''
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, activeIndex])

  return (
    <>
      <div className="gallery-grid">
        {items.map((item, index) => (
          <button
            key={item.src}
            type="button"
            className="gallery-grid__item"
            style={{ '--stagger': index }}
            onClick={() => setActiveIndex(index)}
            aria-label={`Enlarge photo: ${item.alt}`}
          >
            <img src={item.src} alt={item.alt} loading="lazy" />
            <span className="gallery-grid__tag">{item.category}</span>
          </button>
        ))}
      </div>

      {isOpen && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={items[activeIndex].alt}
          onClick={close}
        >
          <button type="button" className="lightbox__close" onClick={close} aria-label="Close">
            &times;
          </button>

          <button
            type="button"
            className="lightbox__nav lightbox__nav--prev"
            aria-label="Previous photo"
            onClick={(event) => {
              event.stopPropagation()
              showPrev()
            }}
          >
            &#8249;
          </button>

          <figure className="lightbox__figure" onClick={(event) => event.stopPropagation()}>
            <img src={items[activeIndex].src} alt={items[activeIndex].alt} />
            <figcaption>{items[activeIndex].alt}</figcaption>
          </figure>

          <button
            type="button"
            className="lightbox__nav lightbox__nav--next"
            aria-label="Next photo"
            onClick={(event) => {
              event.stopPropagation()
              showNext()
            }}
          >
            &#8250;
          </button>
        </div>
      )}
    </>
  )
}
