import React from 'react'

import instagram from '../img/social/instagram.svg'
import facebook from '../img/social/facebook.svg'
import linkedin from '../img/social/linkedin.svg'
import separator from '../img/separator.png'

const Footer = class extends React.Component {
  render() {
    return (
      <footer className="footer">
        <div className="content has-text-centered">
          <div className="container has-text-black">
            <h4 id="footer-tagline">ROMANTIC. IDEALIST.</h4>
            {/*<hr className="separator"></hr>*/}
            <span className="separator footer-separator" aria-hidden="true" style={{ WebkitMaskImage: `url("${separator}")`, maskImage: `url("${separator}")` }}>
              <img src={separator} alt=""/>
            </span>
            <div className="column">
              TeaPetra 2020.
            </div>
            <div className="column" style={{padding: 0}}>
              Archived portfolio demo · No bookings or enquiries
            </div>
            <div className="column social-icons">
              <span className="social-icon" title="Instagram — inactive in this demo">
                <img
                  src={instagram}
                  alt="Instagram"
                />
              </span>
              <span className="social-icon" title="Facebook — inactive in this demo">
                <img
                  src={facebook}
                  alt="Facebook"
                />
              </span>
              <span className="social-icon" title="Linkedin — inactive in this demo">
                <img
                  src={linkedin}
                  alt="Linkedin"
                />
              </span>
              {/*<span title="scrolltop" onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}>
                <img
                  src={scrolltop}
                  alt="scrolltop"
                  style={{ width: '1.5em', height: '1.5em', padding: "5px", background: "#000", opacity: 0.6, borderRadius: 50 }}
                />
              </span>*/}
            </div>
          </div>
        </div>
      </footer>
    )
  }
}

export default Footer
