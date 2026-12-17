import { Link } from 'react-router-dom'
import { Seo } from '../components/seo/Seo'
import { Container } from '../components/ui/Container'
import { ButtonLink } from '../components/ui/Button'

export function NotFoundPage() {
  return (
    <>
      <Seo title="Page Not Found" description="The page you requested could not be found." path="/404" />
      <div className="page-top">
        <Container className="py-16 text-center">
          <p className="text-sm font-semibold tracking-[0.18em] uppercase text-brand-blue mb-3">404</p>
          <h1 className="font-display text-4xl font-bold text-ink">Page not found</h1>
          <p className="mt-4 text-ink-muted max-w-md mx-auto">The page you’re looking for doesn’t exist or has been moved.</p>
          <ButtonLink href="/" className="mt-8">Back to Home</ButtonLink>
          <p className="mt-6 text-sm text-ink-faint">
            Or visit the <Link to="/contact" className="text-brand-blue hover:underline">contact page</Link>.
          </p>
        </Container>
      </div>
    </>
  )
}

