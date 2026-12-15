import React from 'react'
import Layout from '../components/Layout'
import { Link } from 'gatsby'

const NotFoundPage = () => (
  <Layout>
    <section className="section page-404">
      <div className="container">
        <div className="content">
          <h1>Page not found</h1>
          <p>The page you are looking for is no longer available.</p>
          <Link className="btn" to="/">BACK TO HOME</Link>
        </div>
      </div>
    </section>
  </Layout>
)

export default NotFoundPage
