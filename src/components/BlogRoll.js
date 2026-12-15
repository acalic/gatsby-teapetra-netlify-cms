import React from 'react'
import PropTypes from 'prop-types'
import { graphql, StaticQuery } from 'gatsby'
import EditorialCard from './EditorialCard'

export class BlogRoll extends React.Component {
  render() {
    const { data, limit } = this.props
    const { edges: posts } = data.allMarkdownRemark

    //console.log("edges:"+JSON.stringify(posts[0].node.frontmatter));

    return (
      <div className="editorial-card-grid">
        {posts &&
          posts.filter(({ node }) => node.frontmatter.postvisible).slice(0, limit).map(({ node: post }) => (
            <EditorialCard key={post.id} post={post} />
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
