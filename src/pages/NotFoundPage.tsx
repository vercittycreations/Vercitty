import { Link } from 'react-router-dom';

export function NotFoundPage() {
  return (
    <section className="shell pb-24 pt-10">
      <h1 className="text-title">This page doesn't exist.</h1>
      <Link to="/" className="btn btn-primary mt-8">
        Go to the homepage
      </Link>
    </section>
  );
}
