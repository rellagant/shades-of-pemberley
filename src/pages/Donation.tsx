import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import PaymentButton from "../components/PaymentButton";
import { loadMicroPayments } from "@todaqmicro/payment-js";

const Donation: React.FC = () => {
  const HASH_5 = import.meta.env.VITE_TODAQ_HASH_5;
  const HASH_50_CENTS = import.meta.env.VITE_TODAQ_HASH_50_CENTS;
  const HASH_5_CENTS = import.meta.env.VITE_TODAQ_HASH_5_CENTS;
  const [micro, setMicro] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
  const initialize = async () => {
      try {
        const micro = await loadMicroPayments(
          import.meta.env.VITE_TODAQ_PUBLIC_SECRET,
          {
            apiVersion: "main",
          }
        );
        setMicro(micro);
        console.log("Payment engine initialized:", micro);
      } catch (error) {
        console.error("Failed to initialize payment engine:", error);
      } finally {
        setLoading(false);
      }
    };
    initialize();
  }, []);

  if (loading) {
    return (
       <Layout title="Support Pemberley Estate">
        <div className="has-text-centered py-6">
          <p>Initializing payment system...</p>
        </div>
      </Layout>
    );
  }

  return (
    <Layout title="Support Pemberley Estate">
      <div className="content has-text-centered mb-6">
        <div className="hero-quote">
          "What are men to rocks and mountains? But what are rocks and mountains
          without proper funding?"
        </div>
        <p className="is-size-5 mt-4">
          Choose your level of patronage to support the preservation of our
          beloved estate. Each contribution, regardless of size, helps maintain
          the grandeur that has enchanted visitors for generations.
        </p>
      </div>

      <div className="columns is-multiline is-centered">
        <PaymentButton
          amount={5.0}
          hash={HASH_5}
          engine={micro}
          title="Grand Benefactor"
          description="Depollution of the Shades of Pemberley - For those with the means and inclination to make a substantial impact on our estate's future."
          buttonClass="is-success"
        />

        <PaymentButton
          amount={0.5}
          hash={HASH_50_CENTS}
          engine={micro}
          title="Noble Patron"
          description="The Esteemed Patronage of Lady Catherine de Bourgh - A respectable contribution worthy of the finest society."
          buttonClass="is-info"
        />

        <PaymentButton
          amount={0.05}
          hash={HASH_5_CENTS}
          engine={micro}
          title="Humble Contributor"
          description="What Excellent Boiled Potatoes! - Even the smallest gestures of kindness are treasured at Pemberley."
          buttonClass="is-warning"
        />
      </div>

      <div className="has-text-centered mt-6">
        <div className="box">
          <h3 className="title is-4 fancy-title mb-4">
            Why Your Support Matters
          </h3>
          <div className="columns is-multiline">
            <div className="column is-4">
              <div className="has-text-centered mb-4">
                <span className="icon is-large has-text-success">
                  <i className="fas fa-tree" style={{ fontSize: "2rem" }}>
                    🌳
                  </i>
                </span>
              </div>
              <h4 className="title is-6">Environmental Preservation</h4>
              <p className="is-size-7">
                Maintaining the pristine natural beauty of our grounds for
                future generations.
              </p>
            </div>
            <div className="column is-4">
              <div className="has-text-centered mb-4">
                <span className="icon is-large has-text-info">
                  <i className="fas fa-building" style={{ fontSize: "2rem" }}>
                    🏛️
                  </i>
                </span>
              </div>
              <h4 className="title is-6">Historical Conservation</h4>
              <p className="is-size-7">
                Preserving the architectural and cultural heritage of the
                Regency era.
              </p>
            </div>
            <div className="column is-4">
              <div className="has-text-centered mb-4">
                <span className="icon is-large has-text-warning">
                  <i className="fas fa-heart" style={{ fontSize: "2rem" }}>
                    ❤️
                  </i>
                </span>
              </div>
              <h4 className="title is-6">Community Engagement</h4>
              <p className="is-size-7">
                Supporting educational programs and public access to our
                cultural treasures.
              </p>
            </div>
          </div>

          <blockquote
            className="is-italic mt-5 p-4"
            style={{
              borderLeft: "4px solid #FDB902",
              backgroundColor: "rgba(253, 185, 2, 0.1)",
            }}>
            "I cannot fix on the hour, or the spot, or the look or the words,
            which laid the foundation. It is too long ago. I was in the middle
            before I knew that I had begun" - to appreciate your generosity.
            <footer className="mt-2">
              <cite>
                - Elizabeth Bennet (with minor modifications for charitable
                purposes)
              </cite>
            </footer>
          </blockquote>
        </div>
      </div>
    </Layout>
  );
};
export default Donation;