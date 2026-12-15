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
      openDropdown: null,
      openedByHover: false,
    }
  }

  componentDidMount() {
    document.addEventListener('pointerdown', this.closeOutside)
  }

  componentWillUnmount() {
    document.removeEventListener('pointerdown', this.closeOutside)
  }

  closeOutside = event => {
    if (this.navElement && !this.navElement.contains(event.target) &&
        (this.state.active || this.state.openDropdown)) this.closeMenu()
  }

  closeMenu = () => this.setState({ active: false, openDropdown: null, openedByHover: false })

  toggleHamburger = () => this.setState(state => ({
    active: !state.active,
    openDropdown: null,
    openedByHover: false,
  }))

  toggleDropdown = name => this.setState(state => ({
    openDropdown: state.openDropdown === name && !state.openedByHover ? null : name,
    openedByHover: false,
  }))

  hoverDropdown = name => {
    if (typeof window !== 'undefined' && window.matchMedia('(min-width: 1024px) and (hover: hover)').matches) {
      this.setState(state => state.openDropdown === name ? null : {
        openDropdown: name,
        openedByHover: Boolean(name),
      })
    }
  }

  closeDropdown = name => this.setState(state => state.openDropdown === name ? {
    openDropdown: null,
    openedByHover: false,
  } : null)

  dropdownProps = name => ({
    className: 'navbar-item dropdown' + (this.state.openDropdown === name ? ' is-active' : ''),
    onMouseEnter: () => this.hoverDropdown(name),
    onMouseLeave: event => {
      if (!event.currentTarget.contains(document.activeElement) &&
          typeof window !== 'undefined' &&
          window.matchMedia('(min-width: 1024px) and (hover: hover)').matches) {
        this.closeDropdown(name)
      }
    },
    onBlur: event => {
      if (!event.currentTarget.contains(event.relatedTarget)) this.closeDropdown(name)
    },
    onKeyDown: event => {
      if (event.key === 'Escape' && this.state.openDropdown === name) {
        event.stopPropagation()
        event.currentTarget.querySelector('button').focus()
        this.closeDropdown(name)
      }
    },
  })

  handleNavKeyDown = event => {
    if (event.key === 'Escape' && this.state.active) {
      this.closeMenu()
      if (this.burger) this.burger.focus()
    }
  }

  render() {
    const categories = this.props.portfolioCategories
    return (
      <nav
        className={"navbar" + (this.props.isHome ? " is-home" : "")}
        ref={element => { this.navElement = element }}
        onKeyDown={this.handleNavKeyDown}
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
              className={`navbar-burger burger ${this.state.active ? 'is-active' : ''}`}
              type="button"
              ref={element => { this.burger = element }}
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
            onClick={event => {
              if (event.target.closest && event.target.closest("a")) this.closeMenu()
            }}
            className={`navbar-menu ${this.state.active ? 'is-active' : ''}`}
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
                <div {...this.dropdownProps('portfolio')}>
                  <div className="dropdown-trigger">
                    <button type="button" aria-controls="portfolio-menu" aria-expanded={this.state.openDropdown === 'portfolio'} onClick={() => this.toggleDropdown('portfolio')}>
                      <Location>
                        {({ location }) => (
                          <span className={location.pathname.split('/')[1] === 'portfolio' ? 'active' : ''}>
                            Portfolio
                          </span>
                        )}
                      </Location>
                    <svg className="dropdown-chevron" viewBox="0 0 16 16" width="12" height="12" fill="none" aria-hidden="true">
                        <path d="M4 6l4 4 4-4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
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

              <div {...this.dropdownProps('musica')}>
                <div className="dropdown-trigger">
                  <button type="button" aria-controls="musica-menu" aria-expanded={this.state.openDropdown === 'musica'} onClick={() => this.toggleDropdown('musica')}>
                    <Location>
                      {({ location }) => {
                        let urlSegments = location.pathname.split("/");
                        return <span className={(urlSegments[1] === 'musica' ? 'active' : '')}>Musica</span>
                      }}
                    </Location>
                  <svg className="dropdown-chevron" viewBox="0 0 16 16" width="12" height="12" fill="none" aria-hidden="true">
                        <path d="M4 6l4 4 4-4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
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
                        Repertoire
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
