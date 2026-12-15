import React from 'react'
import Layout from '../../components/Layout'
//import Header from '../../components/Header'

export default class Index extends React.Component {
  state = { ready: false, submissionAttempted: false }

  componentDidMount() {
    this.setState({ ready: true })
  }

  handleSubmit = event => {
    event.preventDefault()
    this.setState({ submissionAttempted: true })
  }

  render() {
    return (
      <Layout>
        {/* <Header
          title={'Contact'}
          backgroundImgUrl={'/img/blog-index.jpg'}>
        </Header> */}
        <section className="section page-contact">
          <div className="container">
            <div className="columns">
              <div className="content column is-10 contact-form-column">
                <header className="contact-form-header">
                  <h1 className="title">Contact</h1>
                  <p className="contact-form-note">Fields marked with <span className="required-mark" aria-hidden="true">*</span> are required.</p>
                </header>
                <form method="post" onSubmit={this.handleSubmit}>
                  <noscript>
                    <p role="status">This archived demo does not accept messages.</p>
                  </noscript>
                  <fieldset className="contact-form-grid" disabled={!this.state.ready}>
                    <div className="field">
                    <label className="label" htmlFor={'name_surname'}>
                      NAME(S) & SURNAME(S) <span className="required-mark" aria-hidden="true">*</span>
                    </label>
                    <div className="control">
                      <input
                        className="input"
                        type={'text'}
                        name={'name_surname'}
                        id={'name_surname'}
                        required={true}
                        aria-label="Name & Surname"
                      />
                    </div>
                  </div>
                  <div className="field">
                    <label className="label" htmlFor={'email'}>
                      E-MAIL <span className="required-mark" aria-hidden="true">*</span>
                    </label>
                    <div className="control">
                      <input
                        className="input"
                        type={'email'}
                        name={'email'}
                        id={'email'}
                        required={true}
                        aria-label="E-mail"
                      />
                    </div>
                  </div>
                  <div className="field">
                    <label className="label" htmlFor={'phone'}>
                      PHONE NUMBER
                    </label>
                    <div className="control">
                      <input
                        className="input"
                        type={'tel'}
                        name={'phone'}
                        id={'phone'}
                        aria-label="Phone number"
                      />
                    </div>
                  </div>
                  <div className="field">
                    <label className="label" htmlFor={'date'}>
                      DESIRED DATE
                    </label>
                    <div className="control">
                      <input
                        className="input"
                        type={'date'}
                        name={'date'}
                        id={'date'}
                        aria-label="Desired date"
                      />
                    </div>
                  </div>
                  <div className="field">
                    <label className="label" htmlFor={'location'}>
                      DESIRED LOCATION
                    </label>
                    <div className="control">
                      <input
                        className="input"
                        type={'text'}
                        name={'location'}
                        id={'location'}
                        aria-label="Desired location"
                      />
                    </div>
                  </div>
                  <div className="field">
                    <div className="label" id="services-label">SERVICES</div>
                    <div className="control radio-group" role="group" aria-labelledby="services-label">
                      <label className="radio">
                        <input type={'radio'} id={'services-1'} name={'services'} value={'music'} aria-label="Music"/>
                        <span>Music</span>
                      </label>
                      <label className="radio">
                        <input type={'radio'} id={'services-2'} name={'services'} value={'photography'} aria-label="Photography"/>
                        <span>Photography</span>
                      </label>
                    </div>
                  </div>
                  <div className="field">
                    <label className="label" htmlFor={'find'}>
                      HOW DID YOU FIND ME
                    </label>
                    <div className="control">
                      <input
                        className="input"
                        type={'text'}
                        name={'find'}
                        id={'find'}
                        placeholder={'Instagram, Facebook, Web site, Friend of yours, LinkedIn'}
                        aria-label="How did you find me"
                      />
                    </div>
                  </div>
                  <div className="field">
                    <label className="label" htmlFor={'social'}>
                      YOUR INSTAGRAM OR FACEBOOK
                    </label>
                    <div className="control">
                      <input
                        className="input"
                        type={'text'}
                        name={'social'}
                        id={'social'}
                        placeholder={'Social profile'}
                        aria-label="Your Instagram or Facebook"
                      />
                    </div>
                  </div>
                  <div className="field contact-full-width">
                    <div className="label" id="style-label">YOUR DREAM STYLE</div>
                    <div className="control radio-group dream-style" role="group" aria-labelledby="style-label">
                      <label className="radio">
                        <input type={'radio'} id={'style-1'} name={'style'} value={'boho'} aria-label="Boho"/>
                        <span>Boho</span>
                      </label>
                      <label className="radio">
                        <input type={'radio'} id={'style-2'} name={'style'} value={'classic'} aria-label="Classic"/>
                        <span>Classic</span>
                      </label>
                      <label className="radio">
                        <input type={'radio'} id={'style-3'} name={'style'} value={'adventurous'} aria-label="Adventurous"/>
                        <span>Adventurous</span>
                      </label>
                      <label className="radio">
                        <input type={'radio'} id={'style-4'} name={'style'} value={'romantic'} aria-label="Romantic"/>
                        <span>Romantic</span>
                      </label>
                    </div>
                  </div>


                  <div className="field contact-full-width">
                    <label className="label" htmlFor={'message'}>
                      MESSAGE <span className="required-mark" aria-hidden="true">*</span>
                    </label>
                    <div className="control">
                      <textarea
                        className="textarea"
                        name={'message'}
                        id={'message'}
                        required={true}
                        aria-label="Message"
                      />
                    </div>
                  </div>
                  <div className="field contact-full-width">
                    <button className="button is-link" type="submit">
                      SEND
                    </button>
                  </div>
                  </fieldset>
                  {this.state.submissionAttempted && (
                    <div className="notification is-danger" role="alert" style={{ marginTop: '1rem' }}>
                      <strong>Contact form unavailable.</strong>
                      <p>This website is an archived portfolio demonstration. The contact form is unavailable and your message has not been sent.</p>
                    </div>
                  )}
                </form>
              </div>
            </div>
          </div>
        </section>
      </Layout>
    )
  }
}
