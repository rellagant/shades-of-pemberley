import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

interface PaymentButtonProps {
  amount: number;
  hash: string;
  engine: any;
  title: string;
  description: string;
  buttonClass: string;
}

const PaymentButton: React.FC<PaymentButtonProps> = ({
  amount,
  hash,
  engine,
  title,
  description,
  buttonClass,
}) => {
  const navigate = useNavigate();
  const containerId = `payment-element-container-${hash}`;

  useEffect(() => {
    if (!engine) return;

    const handlePaymentSuccess = (event: any) => {
      console.log("Payment successful:", event.detail);
      navigate(`/thank-you?amount=${amount}`);
    };

    document.addEventListener("payment", handlePaymentSuccess);

    // Initialize payment
    (async () => {
      try {
        const elements = engine.elements();
        const element = await elements.create("payment", {
          hash,
          theme: "light",
          styles: {
            colorPrimary: "#000000",
            colorBackground: "#a39f96ff",
            borderRadius: "1rem",
          },
        });
        const container = document.getElementById(containerId);
        if (container) element.mount(container);
      } catch (error) {
        console.error("Payment initialization failed:", error);
      }
    })();

    return () => document.removeEventListener("payment", handlePaymentSuccess);
  }, [engine, hash, containerId, navigate, amount]);

  return (
    <div className="column is-4-desktop is-6-tablet">
      <div className={`card donation-card ${buttonClass}`}>
        <div className="card-header">
          <p className="card-header-title has-text-centered fancy-title is-size-5">
            {title}
          </p>
        </div>
        <div className="card-content">
          <div className="content has-text-centered">
            <p className="title is-1 has-text-weight-bold mb-3">
              ${amount.toFixed(2)}
            </p>
            <p className="subtitle is-6 mb-4">{description}</p>

            <div
              id={containerId}
              className="payment-container"
              style={{ marginTop: "1rem", minHeight: "50px" }}></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentButton;