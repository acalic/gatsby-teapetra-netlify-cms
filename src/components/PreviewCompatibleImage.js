import React from 'react'
import PropTypes from 'prop-types'
import Img from 'gatsby-image'
import { responsivePhoto, restoreOriginal } from './responsivePhoto'

const PreviewCompatibleImage = ({ imageInfo }) => {
  const imageStyle = { borderRadius: '5px' }
  const { alt = '', childImageSharp, image, sizes = '(max-width: 767px) 90vw, 360px' } = imageInfo

  if (!!image && !!image.childImageSharp) {
    return (
      <Img style={imageStyle} fluid={image.childImageSharp.fluid} alt={alt} />
    )
  }

  if (!!childImageSharp) {
    return <Img style={imageStyle} fluid={childImageSharp.fluid} alt={alt} />
  }

  if (typeof image === 'string') {
    const { fallback, ...attributes } = responsivePhoto(image, [320, 480, 640, 960], sizes)
    return <img {...attributes} style={imageStyle} alt={alt} loading="lazy"
      decoding="async" onError={event => restoreOriginal(event, fallback)} />
  }

  return null
}

PreviewCompatibleImage.propTypes = {
  imageInfo: PropTypes.shape({
    alt: PropTypes.string,
    childImageSharp: PropTypes.object,
    image: PropTypes.oneOfType([PropTypes.object, PropTypes.string]).isRequired,
    style: PropTypes.object,
  }).isRequired,
}

export default PreviewCompatibleImage
