import React, { Component } from 'react'
import PropTypes from 'prop-types'
import Carousel, { Modal, ModalGateway } from 'react-images'
import { responsivePhoto, restoreOriginal } from './responsivePhoto'

export default class ResponsiveGallery extends Component {
  state = { lightboxIsOpen: false, currentImage: 0 }
  lastTrigger = null

  openLightbox = (index, event) => {
    this.lastTrigger = event.currentTarget
    this.setState({ currentImage: index, lightboxIsOpen: true })
  }

  closeLightbox = () => {
    this.setState({ lightboxIsOpen: false }, () => {
      if (this.lastTrigger) this.lastTrigger.focus()
    })
  }

  render() {
    const { images = [] } = this.props
    return (
      <div className="portfolio-photo-gallery">
        <div className="portfolio-photo-grid">
          {images.map((photo, index) => {
            const { fallback, ...image } = responsivePhoto(photo.thumbnail || photo.src,
              [320, 480, 640, 960], '(max-width: 600px) 90vw, (max-width: 1023px) 45vw, 340px')
            return (
              <button type="button" className="portfolio-photo-tile" key={index}
                aria-label={'Open photograph ' + (index + 1)}
                onClick={event => this.openLightbox(index, event)}>
                <img {...image} alt="" loading={index < 3 ? 'eager' : 'lazy'}
                  decoding="async" onError={event => restoreOriginal(event, fallback)} />
              </button>
            )
          })}
        </div>
        <ModalGateway>
          {this.state.lightboxIsOpen && (
            <Modal onClose={this.closeLightbox}>
              <Carousel currentIndex={this.state.currentImage} views={images} />
            </Modal>
          )}
        </ModalGateway>
      </div>
    )
  }
}

ResponsiveGallery.propTypes = { images: PropTypes.array }
