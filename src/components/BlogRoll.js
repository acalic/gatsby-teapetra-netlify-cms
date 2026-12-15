import React from 'react'
import PropTypes from 'prop-types'
import { Link, graphql, StaticQuery } from 'gatsby'
import PreviewCompatibleImage from './PreviewCompatibleImage'

export class BlogRoll extends React.Component {
  render() {
    const { data, limit } = this.props
    const { edges: posts } = data.allMarkdownRemark

    //console.log("edges:"+JSON.stringify(posts[0].node.frontmatter));

    return (
      <div className="blog-story-grid">
        {posts &&
          posts.filter(({ node }) => node.frontmatter.postvisible).slice(0, limit).map(({ node: post }) => (
            <article
              className="blog-story-card"
              key={post.id}
            >
              <Link 
                to={post.fields.slug}
                className="blog-story-link"
              >
                <div className="blog-story-media">
                  <PreviewCompatibleImage
                    imageInfo={{
                      image: post.frontmatter.featuredimage,
                      alt: '',
                      sizes: '(max-width: 600px) 90vw, (max-width: 1023px) 45vw, 360px',
                    }}
                  />
                </div>
                <h3 className="blog-story-title">{post.frontmatter.title}</h3>
              </Link>
            </article>
          ))}
      </div>
    )
  }
}

BlogRoll.propTypes = {
  limit: PropTypes.number,
  data: PropTypes.shape({
    allMarkdownRemark: PropTypes.shape({
      edges: PropTypes.array,
    }),
  }),
}

export default props => (
  <StaticQuery
    query={graphql`
      query BlogRollQuery {
        allMarkdownRemark(
          sort: { order: DESC, fields: [frontmatter___date] }
          filter: { frontmatter: { templateKey: { eq: "blog-post" } } }
        ) {
          edges {
            node {
              excerpt(pruneLength: 400)
              id
              fields {
                slug
              }
              frontmatter {
                title
                templateKey
                date(formatString: "MMMM DD, YYYY")
                postvisible
                featuredimage
              }
            }
          }
        }
      }
    `}
    render={(data, count) => <BlogRoll {...props} data={data} count={count} />}
  />
)
