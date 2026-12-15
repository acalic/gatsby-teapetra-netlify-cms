import React from 'react'
import PropTypes from 'prop-types'
import { normalizeTags, tagLabel } from '../utils/tags'
import Helmet from 'react-helmet'
import { graphql, Link } from 'gatsby'
import Layout from '../components/Layout'
import Content, { HTMLContent } from '../components/Content'

export const BlogPostTemplate = ({
  content,
  contentComponent,
  description,
  date,
  dateTime,
  tags,
  title,
  editorialGallery = false,
  helmet,
}) => {
  const PostContent = contentComponent || Content
  const canonicalTags = normalizeTags(tags)
  const hasDescription = description && description.trim() && !/^\*+$/.test(description.trim())

  return (
    <section className="section blog-article">
      {helmet || ''}
      <article className="content blog-article-inner">
        <nav className="blog-article-navigation" aria-label="Blog navigation">
          <Link to="/blog/">← Back to blog</Link>
        </nav>
        <header className="blog-article-header">
          {date && <time className="blog-article-date" dateTime={dateTime}>{date}</time>}
          <h1 className="title">{title}</h1>
          {hasDescription && <p className="blog-article-description">{description}</p>}
        </header>
        <PostContent className={"article-media blog-article-body" + (editorialGallery || /^samo moment$/i.test(title || "") ? " story-photo-essay" : "")} content={content} />
        {canonicalTags.length > 0 && (
          <section className="post-tags" aria-label="Article tags">
            <h2>Tags</h2>
            <ul className="taglist tag-chips">
              {canonicalTags.map(tag => (
                <li key={tag}>
                  <Link to={`/tags/${tag}/`}>{tagLabel(tag)}</Link>
                </li>
              ))}
            </ul>
          </section>
        )}
        <nav className="blog-article-end" aria-label="More stories">
          <Link to="/blog/" className="btn">VIEW ALL STORIES</Link>
        </nav>
      </article>
    </section>
  )
}

BlogPostTemplate.propTypes = {
  content: PropTypes.node.isRequired,
  contentComponent: PropTypes.func,
  description: PropTypes.string,
  date: PropTypes.string,
  dateTime: PropTypes.string,
  tags: PropTypes.arrayOf(PropTypes.string),
  title: PropTypes.string,
  editorialGallery: PropTypes.bool,
  helmet: PropTypes.object,
}

const BlogPost = ({ data }) => {
  const { markdownRemark: post } = data

  return (
    <Layout>
      <BlogPostTemplate
        content={post.html}
        contentComponent={HTMLContent}
        description={post.frontmatter.description}
        date={post.frontmatter.date}
        dateTime={post.frontmatter.dateTime}
        helmet={
          <Helmet titleTemplate="%s | Blog">
            <title>{`${post.frontmatter.title}`}</title>
            <meta
              name="description"
              content={`${post.frontmatter.description}`}
            />
          </Helmet>
        }
        tags={post.frontmatter.tags}
        title={post.frontmatter.title}
        editorialGallery={/\/2020-05-21-samo-moment\/?$/.test(post.fields.slug)}
      />
    </Layout>
  )
}

BlogPost.propTypes = {
  data: PropTypes.shape({
    markdownRemark: PropTypes.object,
  }),
}

export default BlogPost

export const pageQuery = graphql`
  query BlogPostByID($id: String!) {
    markdownRemark(id: { eq: $id }) {
      id
      html
      fields { slug }
      frontmatter {
        date(formatString: "MMMM DD, YYYY")
        dateTime: date(formatString: "YYYY-MM-DD")
        title
        description
        tags
      }
    }
  }
`
