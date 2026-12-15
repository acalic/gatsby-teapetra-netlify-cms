import React from 'react'
import Helmet from 'react-helmet'
import { Link, graphql } from 'gatsby'
import Layout from '../components/Layout'
import { BlogRoll } from '../components/BlogRoll'
import { tagLabel } from '../utils/tags'

export default function TagRoute({ data, pageContext }) {
  const { tag } = pageContext
  const label = tagLabel(tag)
  const posts = data.allMarkdownRemark.edges
  const totalCount = posts.filter(({ node }) => node.frontmatter.postvisible).length

  return (
    <Layout>
      <section className="section tag-results">
        <Helmet title={label + ' | ' + data.site.siteMetadata.title} />
        <div className="container content">
          <div className="columns">
            <div className="column is-10 is-offset-1">
              <div className="tag-navigation">
                <Link to="/blog/">← Back to blog</Link>
                <Link to="/tags/">Browse all tags</Link>
              </div>
              <header className="tag-heading">
                <h1 className="title">{label}</h1>
                <p>{totalCount} {totalCount === 1 ? 'story' : 'stories'}</p>
              </header>
              {totalCount > 0 ? <BlogRoll data={data} /> : (
                <p>No published stories with this tag yet.</p>
              )}
            </div>
          </div>
        </div>
      </section>
    </Layout>
  )
}

export const tagPageQuery = graphql`
  query TagPage($tag: String) {
    site {
      siteMetadata { title }
    }
    allMarkdownRemark(
      limit: 1000
      sort: { fields: [frontmatter___date], order: DESC }
      filter: { fields: { canonicalTags: { in: [$tag] } }, frontmatter: { templateKey: { eq: "blog-post" }, postvisible: { eq: true } } }
    ) {
      edges {
        node {
          id
          fields { slug }
          frontmatter {
            title
            featuredimage
            postvisible
          }
        }
      }
    }
  }
`
