import { Link } from 'react-router-dom';
import Layout from '../components/Layout';

const Home: React.FC = () => {
  return (
    <Layout title="Welcome to Pemberley Estate">
      <div className="content">
        <div className="box has-text-centered">
          <div className="hero-quote">
            "It is a truth universally acknowledged, that a single person in possession 
            of good fortune, must be in want of supporting a worthy cause."
          </div>
          
          <div className="columns is-centered">
            <div className="column is-8">
              <p className="is-size-5 mb-5">
                In the spirit of Mr. Darcy's generous nature and Elizabeth's charitable heart, 
                we invite you to contribute to the preservation and beautification of our beloved 
                Pemberley grounds and the continuation of its noble traditions.
              </p>
              
              <p className="mb-5">
                Your patronage will ensure that future generations may enjoy the same natural beauty 
                and refined elegance that has graced these grounds for centuries. Whether you choose 
                to support our grand restoration efforts or contribute to our more modest endeavors, 
                every gesture of generosity is received with the utmost gratitude.
              </p>
              
              <div className="buttons is-centered mb-5">
                <Link to="/donation" className="button is-primary is-large fancy-title">
                  <span className="icon">💝</span>
                  <span>Support Our Endeavors</span>
                </Link>
              </div>
              
              <div className="estate-links">
                <h3 className="title is-4 fancy-title mb-4">Explore the Estate</h3>
                <div className="buttons is-centered">
                  <button className="button is-light is-medium">
                    <span className="icon">📚</span>
                    <span>Darcy Library</span>
                  </button>
                  <button className="button is-light is-medium">
                    <span className="icon">🌹</span>
                    <span>Rose Gardens</span>
                  </button>
                  <button className="button is-light is-medium">
                    <span className="icon">🏛️</span>
                    <span>Portrait Gallery</span>
                  </button>
                  <button className="button is-light is-medium">
                    <span className="icon">🦚</span>
                    <span>Peacock Grounds</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="columns is-multiline mt-6">
          <div className="column is-6">
            <div className="box">
              <h4 className="title is-5 fancy-title">Recent Improvements</h4>
              <ul>
                <li>Restoration of the East Wing tapestries</li>
                <li>Replanting of the maze gardens</li>
                <li>Conservation of the music room pianoforte</li>
                <li>Repair of the ornamental bridge</li>
              </ul>
            </div>
          </div>
          <div className="column is-6">
            <div className="box">
              <h4 className="title is-5 fancy-title">Upcoming Projects</h4>
              <ul>
                <li>Depollution of the shades</li>
                <li>Expansion of the servants' quarters</li>
                <li>Installation of modern conveniences</li>
                <li>Preservation of the fishing stream</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Home;