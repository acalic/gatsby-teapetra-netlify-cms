import React from 'react'
import PropTypes from 'prop-types'
import { graphql } from 'gatsby'
import Layout from '../components/Layout'
//import Header from '../components/Header'
import Content, { HTMLContent } from '../components/Content'
//import PreviewCompatibleImage from '../components/PreviewCompatibleImage'

// Keep CMS Markdown editable and open only YouTube links on the Videos page externally.
export const openVideoLinksInNewTab = html =>
  html.replace(/<a\b[^>]*>/gi, anchor => {
    if (!/\shref=(["'])https:\/\/(?:www\.)?(?:youtube\.com|youtu\.be)\/[^"']*\1/i.test(anchor)) return anchor
    return anchor
      .replace(/\s(?:target|rel)=(["'])[^"']*\1/gi, '')
      .replace(/>$/, ' target="_blank" rel="noopener noreferrer">')
  })

export const MusicaPageTemplate = ({ title, content, contentComponent, isRepertoire = false, isBiography = false, isVideos = false }) => {
  const PageContent = contentComponent || Content
  const videosPage = isVideos || /^videos$/i.test(title || '')
  const pageContent = videosPage && typeof content === 'string'
    ? openVideoLinksInNewTab(content)
    : content
  const contentClasses = [
    "content article-media",
    (isRepertoire || /^repertoar$/i.test(title || "")) && "repertoire-content",
    (isBiography || /^(bio|biography)$/i.test(title || "")) && "biography-content",
    videosPage && "music-videos-content",
  ].filter(Boolean).join(" ")

  return (
    <section className="section section--gradient page-musica">
      <div className="container">
        <div className="columns">
          <div className="column is-10 is-offset-1">
            <div className="content">
              <h1 className="title is-size-3 is-bold-light">
                {title}
              </h1>
              <div className="page-musica-content">

                  <PageContent className={contentClasses} content={pageContent} />

              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

MusicaPageTemplate.propTypes = {
  title: PropTypes.string,
  content: PropTypes.string,
  contentComponent: PropTypes.func,
  isRepertoire: PropTypes.bool,
  isBiography: PropTypes.bool,
  isVideos: PropTypes.bool,
}

const MusicaPage = ({ data }) => {
  const { markdownRemark: post } = data

  return (
    <Layout>
      {/* <Header
        title={'About Me'}
        backgroundImgUrl={'/img/blog-index.jpg'}>
      </Header> */}
      <MusicaPageTemplate
        contentComponent={HTMLContent}
        title={post.frontmatter.title}
        isRepertoire={/^\/musica\/prices\/?$/.test(post.fields.slug)}
        isBiography={/^\/musica\/biography\/?$/.test(post.fields.slug)}
        isVideos={/^\/musica\/videos\/?$/.test(post.fields.slug)}
        content={post.html}
      />
    </Layout>
  )
}

MusicaPage.propTypes = {
  data: PropTypes.object.isRequired,
}

export default MusicaPage

export const musicaPageQuery = graphql`
  query MusicaPage($id: String!) {
    markdownRemark(id: { eq: $id }) {
      html
      fields { slug }
      frontmatter {
        title
      }
    }
  }
`
