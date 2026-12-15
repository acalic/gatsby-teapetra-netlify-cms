import React from 'react'
import { tagLabel } from '../../utils/tags'
import Helmet from 'react-helmet'
import { Link, graphql } from 'gatsby'
import Layout from '../../components/Layout'

const TagsPage = ({
  data: {
    allMarkdownRemark: { group },
    site: {
      siteMetadata: { title },
    },
  },
}) => (
  <Layout>
    <section className="section tag-index">
      <Helmet title={`Tags | ${title}`} />
      <div className="container content">
        <div className="columns">
          <div className="column is-10 is-offset-1">
            <div className="tag-navigation">
              <Link to="/blog/">← Back to blog</Link>
            </div>
            <header className="tag-heading">
              <h1 className="title">Browse by tag</h1>
              <p>Explore stories by topic.</p>
            </header>
            <ul className="taglist tag-chips">
              {group.map(tag => (
                <li key={tag.fieldValue}>
                  <Link to={`/tags/${tag.fieldValue}/`}>
                    {tagLabel(tag.fieldValue)} <span className="tag-count">{tag.totalCount}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  </Layout>
)

export default TagsPage

export const tagPageQuery = graphql`
  query TagsQuery {
    site {
      siteMetadata {
        title
      }
    }
    allMarkdownRemark(limit: 1000, filter: { frontmatter: { templateKey: { eq: "blog-post" }, postvisible: { eq: true } } }) {
      group(field: fields___canonicalTags) {
        fieldValue
        totalCount
      }
    }
  }
`
