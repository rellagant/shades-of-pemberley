import { Link, useLocation } from 'react-router-dom';

interface LayoutProps {
  children: React.ReactNode;
  title?: string;
}

const Layout: React.FC<LayoutProps> = ({ children, title }) => {
  const location = useLocation();
  
  return (
    <div className="pride-prejudice">
      <nav className="navbar is-light" role="navigation" aria-label="main navigation">
        <div className="container">
          <div className="navbar-brand">
            <Link className="navbar-item" to="/">
              <strong className="fancy-title is-size-4">🏛️ Pemberley Patronage</strong>
            </Link>
          </div>
          
          <div className="navbar-menu">
            <div className="navbar-end">
              <Link 
                className={`navbar-item ${location.pathname === '/' ? 'has-text-weight-bold' : ''}`} 
                to="/"
              >
                Home
              </Link>
              <Link 
                className={`navbar-item ${location.pathname === '/donation' ? 'has-text-weight-bold' : ''}`} 
                to="/donation"
              >
                Support Us
              </Link>
            </div>
          </div>
        </div>
      </nav>
      
      <div className="container">
        <div className="columns is-centered">
          <div className="column is-10-tablet is-8-desktop">
            {title && (
              <div className="has-text-centered my-6">
                <h1 className="title is-2 fancy-title">{title}</h1>
              </div>
            )}
            <main>
              {children}
            </main>
          </div>
        </div>
      </div>
      
      <footer className="footer mt-6" style={{ backgroundColor: 'rgba(248, 244, 230, 0.5)' }}>
        <div className="content has-text-centered">
          <p className="is-size-7">
            <strong>Pemberley Estate</strong> - Preserving elegance since 1813.
            <br />
            "In vain have I struggled. It will not do. My feelings will not be repressed." - For charitable giving.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Layout;