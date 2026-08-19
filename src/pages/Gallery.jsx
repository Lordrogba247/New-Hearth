import Gallery from '../components/Gallery.jsx'
import { GALLERY_ITEMS } from '../data/content.jsx'
import '../styles/GalleryPage.css'

export default function GalleryPage() {
  return (
    <section className="section gallery-page">
      <div className="container">
        <div className="section-heading">
          <p className="section-eyebrow">Portfolio</p>
          <h1>A shop full of finished work</h1>
          <p>Click any photo to see it full-size. Use the arrow keys or the on-screen arrows to move between pieces.</p>
        </div>

        <Gallery items={GALLERY_ITEMS} />
      </div>
    </section>
  )
}
