import { Link } from 'react-router-dom';
import { Seo } from '../components/Seo';

export default function NotFound() {
  return (
    <div className="container page-top" style={{ minHeight: '50vh' }}>
      <Seo title="Page not found" />
      <h1 className="page-title">Page not found</h1>
      <p className="lead" style={{ marginTop: 20 }}>This address does not match a page on the site.</p>
      <div className="actions" style={{ marginTop: 24 }}>
        <Link className="btn" to="/">Go to the home page</Link>
        <Link className="link-quiet" to="/projects">Projects</Link>
      </div>
    </div>
  );
}
