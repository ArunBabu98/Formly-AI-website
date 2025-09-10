
import Head from 'next/head'
import Header from '../components/Header'
import Footer from '../components/Footer'

export default function Terms(){return (
  <div>
    <Head>
      <title>Terms & Conditions — FormlyAI</title>
    </Head>
    <Header/>
    <main className="container">
      <h1>Terms & Conditions</h1>
      <p className="muted">Last updated: September 10, 2025</p>

      <section className="card" style={{marginTop:16}}>
        <h2>Acceptance</h2>
        <p className="muted">By using FormlyAI (the "App"), you agree to these Terms. If you do not agree, do not use the App.</p>
      </section>

      <section className="card" style={{marginTop:16}}>
        <h2>Use of the App</h2>
        <p className="muted">FormlyAI enables the generation of forms from voice input. You are responsible for all content you create using the App, including any personal data you record or collect.</p>
      </section>

      <section className="card" style={{marginTop:16}}>
        <h2>Third-Party Services</h2>
        <p className="muted">We integrate with third-party providers (such as cloud speech-to-text and AI providers). Use of these services may be subject to additional terms from those providers.</p>
      </section>

      <section className="card" style={{marginTop:16}}>
        <h2>Content & Intellectual Property</h2>
        <p className="muted">You retain ownership of content you create. By using the App, you grant us a limited license to process content as required to provide the service (including sending data to AI providers).</p>
      </section>

      <section className="card" style={{marginTop:16}}>
        <h2>Limitation of Liability</h2>
        <p className="muted">To the extent permitted by law, FormlyAI is provided "as is" without warranties. We are not liable for indirect, incidental, or consequential damages arising from using the App.</p>
      </section>

      <section className="card" style={{marginTop:16}}>
        <h2>Governing Law</h2>
        <p className="muted">These Terms are governed by the laws of the jurisdiction where FormlyAI is operated.</p>
      </section>

    </main>
    <Footer/>
  </div>
)}
