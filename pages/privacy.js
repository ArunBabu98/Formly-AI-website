import Head from "next/head";
import Header from "../components/Header";
import Footer from "../components/Footer";

export default function Privacy() {
  return (
    <div className="page-transition">
      <Head>
        <title>Privacy Policy — FormlyAI</title>
        <meta name="robots" content="index,follow" />
      </Head>
      <Header />
      <main className="container page-content">
        <h1>Privacy Policy</h1>
        <p className="muted">Last updated: September 10, 2025</p>

        <section className="card" style={{ marginTop: 16 }}>
          <h2>Overview</h2>
          <p>
            FormlyAI ("we", "us", "our") values your privacy. This policy
            explains how we collect, use, and share information — especially
            voice recordings — when you use our Android app.
          </p>
        </section>

        <section className="card" style={{ marginTop: 16 }}>
          <h2>Information We Collect</h2>
          <ul className="muted">
            <li>
              <strong>Voice recordings:</strong> When you use voice features,
              short audio clips or transcriptions are captured to convert speech
              into structured form fields.
            </li>
            <li>
              <strong>Form content:</strong> Generated forms, form responses,
              and metadata (timestamps, field types).
            </li>
            <li>
              <strong>Device & usage data:</strong> Device model, OS version,
              app version, crash logs, and basic analytics.
            </li>
          </ul>
        </section>

        <section className="card" style={{ marginTop: 16 }}>
          <h2>How We Use Voice & Text Data</h2>
          <p className="muted">
            Voice recordings and their transcriptions are processed to provide
            the core service — transforming speech into structured forms. We
            may:
          </p>
          <ul className="muted">
            <li>
              Send audio or text to third-party speech-to-text and AI services
              (for example OpenAI) to generate form structure and improve
              accuracy.
            </li>
            <li>
              Store recordings and transcriptions temporarily to perform
              processing and to allow users to re-edit or export forms.
            </li>
            <li>
              Use anonymized or aggregated data to improve models and service
              quality.
            </li>
          </ul>
          <p className="muted">
            <strong>Important:</strong> We do not sell your voice recordings or
            form contents to third parties. We only share data with service
            providers necessary to deliver the product (e.g., cloud
            speech-to-text or AI providers) and under contract.
          </p>
        </section>

        <section className="card" style={{ marginTop: 16 }}>
          <h2>User Controls</h2>
          <ul className="muted">
            <li>
              Recordings and generated forms are stored locally by default. You
              can delete any saved recordings or forms from the app.
            </li>
            <li>
              We provide toggles to opt out of optional analytics and model
              improvement data sharing.
            </li>
            <li>
              If you request, we will delete your account data in accordance
              with applicable law — contact us at privacy@formlyai.example
            </li>
          </ul>
        </section>

        <section className="card" style={{ marginTop: 16 }}>
          <h2>Security</h2>
          <p className="muted">
            We use industry-standard safeguards to protect data in transit and
            at rest. Third-party providers used for AI or speech processing have
            their own security practices which we evaluate before integration.
          </p>
        </section>

        <section className="card" style={{ marginTop: 16 }}>
          <h2>Data Retention</h2>
          <p className="muted">
            We retain voice recordings and transcriptions only as long as
            necessary to provide the service, unless you explicitly save them.
            Retention periods and deletion options are available in-app.
          </p>
        </section>

        <section className="card" style={{ marginTop: 16 }}>
          <h2>Contact</h2>
          <p className="muted">
            Questions or requests: privacy@formlyai.example
          </p>
        </section>
      </main>
      <Footer />
    </div>
  );
}
