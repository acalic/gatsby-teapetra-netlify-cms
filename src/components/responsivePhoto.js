const origin = 'https://res.cloudinary.com/teapetradotcom/image/upload/'

export const responsivePhoto = (source, widths, sizes) => {
  if (typeof source !== 'string' || !source.startsWith(origin) ||
      !/^v\d+\//.test(source.slice(origin.length))) return { src: source }

  const resize = width => source.replace(origin, origin + 'c_limit,w_' + width + ',f_auto,q_auto:good/')
  return {
    src: resize(widths[widths.length - 1]),
    srcSet: widths.map(width => resize(width) + ' ' + width + 'w').join(', '),
    sizes,
    fallback: source,
  }
}

export const restoreOriginal = (event, fallback) => {
  const img = event.currentTarget
  if (fallback && img.getAttribute('src') !== fallback) {
    img.removeAttribute('srcset')
    img.removeAttribute('sizes')
    img.src = fallback
  }
}
