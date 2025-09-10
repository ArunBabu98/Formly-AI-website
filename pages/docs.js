
import Head from 'next/head'
import Header from '../components/Header'
import Footer from '../components/Footer'

export default function Docs(){return (
  <div>
    <Head>
      <title>Documentation — FormlyAI</title>
    </Head>
    <Header/>
    <main className="container">
      <h1>Documentation</h1>
      <section className="card" style={{marginTop:16}}>
        <h2>How it works</h2>
        <p className="muted">1. Tap the microphone and describe the form you want (e.g., "Create a feedback form with name, rating, and comments").</p>
        <p className="muted">2. FormlyAI transcribes your speech and uses AI to infer field types, validations and layout.</p>
        <p className="muted">3. Edit the generated form, save it locally, export as PDF, or share a link.</p>
      </section>

      <section className="card" style={{marginTop:16}}>
        <h2>Data & Privacy</h2>
        <p className="muted">Voice data may be sent to third-party speech-to-text or AI services for processing. See the Privacy Policy for details.</p>
      </section>

      <section className="card" style={{marginTop:16}}>
        <h2>FAQ</h2>
        <p className="muted"><strong>Q:</strong> Is my voice stored?</p>
        <p className="muted"><strong>A:</strong> Recordings used for processing are stored only as needed and can be deleted. Local saving is available for forms you choose to keep.</p>
      </section>
    </main>
    <Footer/>
  </div>
)}
