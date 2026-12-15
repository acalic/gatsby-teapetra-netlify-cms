import React from 'react'
import PropTypes from 'prop-types'
import { Link } from 'gatsby'
import PreviewCompatibleImage from './PreviewCompatibleImage'

// Shared photography-first card: keep original framing and put the title below.
const EditorialCard = ({ post, showTitle = true }) => (
  <article className="editorial-card">
    <Link to={post.fields.slug} className="editorial-card-link" aria-label={showTitle ? undefined : post.frontmatter.title}>
      <div className="editorial-card-media">
        <PreviewCompatibleImage
          imageInfo={{
            image: post.frontmatter.featuredimage,
            alt: '',
            sizes: '(max-width: 600px) 90vw, (max-width: 1023px) 45vw, 360px',
          }}
        />
      </div>
      {showTitle && <h3 className="editorial-card-title">{post.frontmatter.title}</h3>}
    </Link>
  </article>
)

EditorialCard.propTypes = {
  showTitle: PropTypes.bool,
  post: PropTypes.shape({
    fields: PropTypes.shape({ slug: PropTypes.string.isRequired }).isRequired,
    frontmatter: PropTypes.shape({
      title: PropTypes.string.isRequired,
      featuredimage: PropTypes.oneOfType([PropTypes.string, PropTypes.object]),
    }).isRequired,
  }).isRequired,
}

export default EditorialCard
