import React from 'react'
import PropTypes from 'prop-types'
import { graphql } from 'gatsby'
import Helmet from 'react-helmet'

import AniLink from "gatsby-plugin-transition-link/AniLink";

import Layout from '../components/Layout'
import BlogRoll from '../components/BlogRoll'

import ImageGallery from 'react-image-gallery';
import './index-page.scss';

import ScrollAnimation from 'react-animate-on-scroll';

const cloudinaryUpload = 'https://res.cloudinary.com/teapetradotcom/image/upload/'
const heroWidths = [480, 640, 768, 1024, 1280, 1600, 1920, 2560]

export const buildCarouselImages = (carousel = {}) =>
  ['image1', 'image2', 'image3'].map((key, index) => {
    const source = (carousel || {})[key]
    if (typeof source !== 'string' || !source) return null

    const item = { original: source, originalAlt: '', primary: index === 0 }
    // CMS currently stores versioned original URLs. Avoid stacking transformations.
    if (!source.startsWith(cloudinaryUpload) ||
        !/^v\d+\//.test(source.slice(cloudinaryUpload.length))) return item

    const resized = width =>
      source.replace(cloudinaryUpload, cloudinaryUpload + 'c_limit,w_' + width + ',f_auto,q_auto:good/')
    return {
      ...item,
      original: resized(1920),
      fallback: source,
      srcSet: heroWidths.map(width => resized(width) + ' ' + width + 'w').join(', '),
      sizes: '100vw',
    }
  }).filter(Boolean)

const renderHeroImage = item => (
  <div className="image-gallery-image">
    <img
      src={item.original}
      srcSet={item.srcSet}
      sizes={item.sizes}
      alt={item.originalAlt}
      loading={item.primary ? 'eager' : 'lazy'}
      fetchpriority={item.primary ? 'high' : 'low'}
      onError={event => {
        const image = event.currentTarget
        if (item.fallback && image.getAttribute('src') !== item.fallback) {
          image.removeAttribute('srcset')
          image.removeAttribute('sizes')
          image.src = item.fallback
        }
      }}
    />
  </div>
)

export const IndexPageTemplate = ({
  textColorWhite,
  image,
  title,
  heading,
  subheading,
  mainpitch,
  description,
  intro,
  mainCarousel
}) => (
  <div>
    {/* <div
      className="full-width-image margin-top-0"
      style={{
        backgroundImage: `url(${
          !!image.childImageSharp ? image.childImageSharp.fluid.src : image
        })`,
        backgroundPosition: `top left`,
        backgroundAttachment: `fixed`,
      }}
    >
      <div
        style={{
          display: 'flex',
          height: '150px',
          lineHeight: '1',
          justifyContent: 'space-around',
          alignItems: 'left',
          flexDirection: 'column',
        }}
      >
        <h1
          className="has-text-weight-bold is-size-3-mobile is-size-2-tablet is-size-1-widescreen"
          style={{
            boxShadow:
              'rgb(255, 68, 0) 0.5rem 0px 0px, rgb(255, 68, 0) -0.5rem 0px 0px',
            backgroundColor: 'rgb(255, 68, 0)',
            color: 'white',
            lineHeight: '1',
            padding: '0.25em',
          }}
        >
          {title}
        </h1>
        <h3
          className="has-text-weight-bold is-size-5-mobile is-size-5-tablet is-size-4-widescreen"
          style={{
            boxShadow:
              'rgb(255, 68, 0) 0.5rem 0px 0px, rgb(255, 68, 0) -0.5rem 0px 0px',
            backgroundColor: 'rgb(255, 68, 0)',
            color: 'white',
            lineHeight: '1',
            padding: '0.25em',
          }}
        >
          {subheading}
        </h3>
      </div>
    </div> */}
    <div className="header-carousel margin-top-0">
      <ImageGallery
        items={buildCarouselImages(mainCarousel)}
        renderItem={renderHeroImage}
        showThumbnails={false}
        showPlayButton={false}
        showFullscreenButton={false}
        useBrowserFullscreen={false}
      />
    </div>
    <section className="section section--gradient">
      <div className="container">
        <div className="columns">
          <div className="column is-10 is-offset-1">
            <div className="content">

              <ScrollAnimation animateIn="slideInUp">
                <div className="landing-headline">
                  Sweetheart, <br/>
                  Let's pour <br/>
                  tangible MAGIC <br/>
                </div>
              </ScrollAnimation >

              <ScrollAnimation animateIn="slideInUp">
                <div className="home-header-paragraph">
                  <h1 className="title">{title}</h1>
                  <p className="subtitle">{description}</p>
                </div>
              </ScrollAnimation >

              {/* <div className="columns">
                <div className="column is-12">
                  <h3 className="has-text-weight-semibold is-size-2">
                    {heading}
                  </h3>
                  <p>{description}</p>
                </div>
              </div> */}
              {/* <Features gridItems={intro.blurbs} /> */}
              {/* <div className="columns">
                <div className="column is-12 has-text-centered">
                  <Link className="btn" to="/products">
                    See all products
                  </Link>
                </div>
              </div> */}

              <ScrollAnimation animateIn="fadeIn">
                <div className="is-12 has-margin-top-3">
                  <h3 className="has-text-weight-semibold">
                    Latest stories
                  </h3>
                  <BlogRoll />
                  <div className="is-12 has-text-centered">
                    <AniLink 
                      fade 
                      to={"/blog"}
                      className="btn"
                    >
                      READ MORE
                    </AniLink>
                  </div>
                </div>
              </ScrollAnimation >

            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
)

IndexPageTemplate.propTypes = {
  title: PropTypes.string,
  description: PropTypes.string,
  mainCarousel: PropTypes.shape({
    image1: PropTypes.oneOfType([PropTypes.object, PropTypes.string]),
    image2: PropTypes.oneOfType([PropTypes.object, PropTypes.string]),
    image3: PropTypes.oneOfType([PropTypes.object, PropTypes.string]),
  }),
}

const IndexPage = ({ data }) => {
  const { frontmatter } = data.markdownRemark

  return (
    <Layout isHome>
      <Helmet>
        <link rel="preconnect" href="https://res.cloudinary.com" />
      </Helmet>
      <IndexPageTemplate
        title={frontmatter.title}
        description={frontmatter.description}
        mainCarousel={frontmatter.mainCarousel}
      />
    </Layout>
  )
}

IndexPage.propTypes = {
  data: PropTypes.shape({
    markdownRemark: PropTypes.shape({
      frontmatter: PropTypes.object
    }),
  }),
}

export default IndexPage

export const pageQuery = graphql`
  query IndexPageTemplate {
    markdownRemark(frontmatter: { templateKey: { eq: "index-page" } }) {
      frontmatter {
        title
        description
        mainCarousel {
          image1
          image2
          image3
        }
      }
    }
  }
`
