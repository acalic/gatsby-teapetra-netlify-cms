import React from 'react'
import PropTypes from 'prop-types'
import { graphql, StaticQuery } from 'gatsby'
import PreviewCompatibleImage from '../components/PreviewCompatibleImage'
import AniLink from "gatsby-plugin-transition-link/AniLink";

export const PortfolioGallery = ({ data, props }) => {

  //let { edges: posts } = data.allMarkdownRemark

  //let filtered = [];
  let reduced = data.allMarkdownRemark.edges.reduce(function(filtered, post) {

    let postGallery = post.node.fields.slug.split("/"); // Splits on a single slash
    postGallery = postGallery[2];

    if (postGallery === props.galleryName) {
       filtered.push(post);
    }

    //console.log(filtered[1]);

    return filtered;
  }, []);

  if (reduced.length === 0) {
    return (
      <div className="has-text-centered" style={{ padding: '4rem 1rem' }}>
        <h1>More stories to come</h1>
        <p>There are no published galleries in this category yet.</p>
        <AniLink fade to="/portfolio/" className="btn">VIEW PORTFOLIO</AniLink>
      </div>
    )
  }

  return (
    <div className="blog columns is-multiline">
      {reduced &&
        reduced.map(({ node: post }) => (
          <article className="is-parent column is-4" key={post.id}>
            <AniLink 
              fade 
              to={post.fields.slug}
              className="image-wrap"
            >
              <PreviewCompatibleImage
                imageInfo={{
                  image: post.frontmatter.featuredimage,
                  alt: `featured image thumbnail for post ${
                    post.frontmatter.title
                  }`,
                }}
              />
              <div className="overlay">{post.frontmatter.title}</div>
            </AniLink>
          </article>
        ))}
    </div>
  )
}

PortfolioGallery.propTypes = {
  data: PropTypes.shape({
    allMarkdownRemark: PropTypes.shape({
      edges: PropTypes.array,
    }),
  }),
}

export default props => (
  <StaticQuery
    query={graphql`
      query PortfolioGallery {
        allMarkdownRemark(
          sort: { order: DESC, fields: [frontmatter___date] }
          filter: {frontmatter: {templateKey: {eq: "portfolio-post"}}}
        ) {
          edges {
            node {
              id
              fields {
                slug
              }
              frontmatter {
                title
                description
                templateKey
                featuredimage
              }
            }
          }
        }
      }
    `}
    render={data => <PortfolioGallery data={data} props={props} />}
  />
)
