import React from 'react'
import Layout from '../../components/Layout'

export default class Contact extends React.Component {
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
        <section className="section">
          <div className="container">
            <div className="content">
              <h1>File Upload</h1>
              <form method="post" onSubmit={this.handleSubmit}>
                <noscript>
                  <p role="status">This archived demo does not accept messages.</p>
                </noscript>
                <fieldset disabled={!this.state.ready} style={{ border: 0, padding: 0, margin: 0, minWidth: 0 }}>
                  <div className="field">
                  <label className="label" htmlFor={'name'} aria-label="Your name">
                    Your name
                  </label>
                  <div className="control">
                    <input
                      className="input"
                      type={'text'}
                      name={'name'}
                      id={'name'}
                      required={true}
                      aria-label="Your name"
                    />
                  </div>
                </div>
                <div className="field">
                  <div className="file">
                    <label className="file-label">
                      <input
                        className="file-input"
                        type="file"
                        name="attachment"
                        aria-label="File"
                      />
                      <span className="file-cta">
                        <span className="file-label">Choose a file…</span>
                      </span>
                    </label>
                  </div>
                </div>
                <div className="field">
                  <button className="button is-link" type="submit" aria-label="Send">
                    Send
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
        </section>
      </Layout>
    )
  }
}
