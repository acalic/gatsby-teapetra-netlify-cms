import React from 'react'
import { Link, graphql, StaticQuery } from 'gatsby'
//import logo from '../img/logo-blue.png'
import logo1 from '../img/TPlogo1 gold.png'
import logo2 from '../img/TPlogo1 gold2.png'
import AniLink from "gatsby-plugin-transition-link/AniLink";
import { Location } from '@reach/router';

const portfolioCategories = [
  { slug: 'wedding', label: 'Wedding' },
  { slug: 'elopement', label: 'Elopement' },
  { slug: 'lifestyle', label: 'Lifestyle' },
]

export const availablePortfolioCategories = edges =>
  portfolioCategories.filter(category =>
    edges.some(({ node }) =>
      node.fields.slug.split('/')[1] === 'portfolio' &&
      node.fields.slug.split('/')[2] === category.slug
    )
  )

const Navbar = class extends React.Component {
  constructor(props) {
    super(props)
    this.state = {
      active: false,
      navBarActiveClass: '',
    }
  }

  toggleHamburger = () => {
    // toggle the active boolean in the state
    this.setState(
      {
        active: !this.state.active,
      },
      // after state has been updated,
      () => {
        // set the class in state for the navbar accordingly
        this.state.active
          ? this.setState({
              navBarActiveClass: 'is-active',
            })
          : this.setState({
              navBarActiveClass: '',
            })
      }
    )
  }

  render() {
    const categories = this.props.portfolioCategories
    return (
      <nav
        className={"navbar" + (this.props.isHome ? " is-home" : "")}
        role="navigation"
        aria-label="main-navigation"
      >
        <div className="container">
          <div className="navbar-brand">
            <Link to="/" className="navbar-item" title="Logo">
              <img className="logo" src={this.props.isHome ? logo2 : logo1} alt="teapetra.com"/>
            </Link>
            {/* Hamburger menu */}
            <button
              className={`navbar-burger burger ${this.state.navBarActiveClass}`}
              type="button"
              aria-label="Toggle navigation"
              aria-controls="navMenu"
              aria-expanded={this.state.active}
              onClick={() => this.toggleHamburger()}
            >
              <span />
              <span />
              <span />
            </button>
          </div>
          <div
            id="navMenu"
            className={`navbar-menu ${this.state.navBarActiveClass}`}
          >
            <div 
              className={"navbar-start has-text-centered "}
            >
              <AniLink duration={0.4} fade className="navbar-item" to="/">
                Home
              </AniLink>
              <AniLink fade duration={0.4} className="navbar-item" to="/about" activeClassName="active">
                About
              </AniLink>
              
              {/* <AniLink fade duration={0.4} className="navbar-item" to="/portfolio" activeClassName="active">
                Portfolio
              </AniLink> */}
              
              {categories.length > 0 && (
                <div className="navbar-item dropdown">
                  <div className="dropdown-trigger">
                    <button type="button" aria-controls="portfolio-menu">
                      <Location>
                        {({ location }) => (
                          <span className={location.pathname.split('/')[1] === 'portfolio' ? 'active' : ''}>
                            Portfolio
                          </span>
                        )}
                      </Location>
                    </button>
                  </div>
                  <div className="dropdown-menu" id="portfolio-menu">
                    <ul className="dropdown-content">
                      {categories.map(category => (
                        <li key={category.slug}>
                          <AniLink fade duration={0.4} to={'/portfolio/' + category.slug} activeClassName="active" partiallyActive={true} className="dropdown-item">
                            {category.label}
                          </AniLink>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}

              <div className="navbar-item dropdown">
                <div className="dropdown-trigger">
                  <button type="button" aria-controls="musica-menu">
                    <Location>
                      {({ location }) => {
                        let urlSegments = location.pathname.split("/");
                        return <span className={(urlSegments[1] === 'musica' ? 'active' : '')}>Musica</span>
                      }}
                    </Location>
                  </button>
                </div>
                <div className="dropdown-menu" id="musica-menu">
                  <ul className="dropdown-content">
                    <li>
                      <AniLink fade duration={0.4} to="/musica/biography" activeClassName="active" partiallyActive={true} className="dropdown-item">
                        Biography
                      </AniLink>
                    </li>
                    <li>
                      <AniLink fade duration={0.4} to="/musica/videos" activeClassName="active" partiallyActive={true} className="dropdown-item">
                        Videos
                      </AniLink>
                    </li>
                    <li>
                      <AniLink fade duration={0.4} to="/musica/prices" activeClassName="active" partiallyActive={true} className="dropdown-item">
                        Prices
                      </AniLink>
                    </li>
                  </ul>
                </div>
              </div>
              <AniLink fade duration={0.4} className="navbar-item" to="/blog" activeClassName="active" partiallyActive={true}>
                Blog
              </AniLink>
              <AniLink fade duration={0.4} className="navbar-item" to="/contact" activeClassName="active">
                Contact
              </AniLink>
              {/* <Link className="navbar-item" to="/contact/examples">
                Form Examples
              </Link> */}
            </div>
          </div>
        </div>
      </nav>
    )
  }
}

export default props => (
  <StaticQuery
    query={graphql`
      query NavbarPortfolioCategories {
        allMarkdownRemark(filter: { frontmatter: { templateKey: { eq: "portfolio-post" } } }) {
          edges {
            node {
              fields {
                slug
              }
            }
          }
        }
      }
    `}
    render={data => (
      <Navbar {...props} portfolioCategories={availablePortfolioCategories(data.allMarkdownRemark.edges)} />
    )}
  />
)
