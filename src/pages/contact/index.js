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
              <div className="content column is-6">
                {/* <h1>Contact</h1> */}
                <form method="post" onSubmit={this.handleSubmit}>
                  <noscript>
                    <p role="status">This archived demo does not accept messages.</p>
                  </noscript>
                  <fieldset disabled={!this.state.ready} style={{ border: 0, padding: 0, margin: 0, minWidth: 0 }}>
                    <div className="field">
                    <label className="label" htmlFor={'name_surname'}>
                      NAME(S) & SURNAME(S)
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
                      E-MAIL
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
                        required={true}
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
                        required={true}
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
                        required={true}
                        aria-label="Desired location"
                      />
                    </div>
                  </div>
                  <div className="field">
                    <label className="label" htmlFor={'services'}>
                      WHAT SERVICES ARE YOU INTERESTED IN
                    </label>
                    <div className="control radio-group">
                      <label className="radio">
                        <input type={'radio'} id={'services-1'} name={'services'} value={'music'} defaultChecked aria-label="Music"/>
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
                        required={true}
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
                        required={true}
                        placeholder={'Let\'s conect'}
                        aria-label="Your Instagram or Facebook"
                      />
                    </div>
                  </div>
                  <div className="field">
                    <label className="label" htmlFor={'style'}>
                      YOUR DREAM STYLE
                    </label>
                    <div className="control radio-group dream-style">
                      <label className="radio">
                        <input type={'radio'} id={'style-1'} name={'style'} value={'boho'} aria-label="Boho"/>
                        <span>Boho</span>
                      </label>
                      <label className="radio">
                        <input type={'radio'} id={'style-2'} name={'style'} value={'classic'} aria-label="Classic" defaultChecked/>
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


                  <div className="field">
                    <label className="label" htmlFor={'message'}>
                      MESSAGE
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
                  <div className="field">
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
