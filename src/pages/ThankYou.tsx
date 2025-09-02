import { useSearchParams, Link } from 'react-router-dom';
import Layout from '../components/Layout';

const ThankYou: React.FC = () => {
  const [searchParams] = useSearchParams();
  const amount = searchParams.get('amount') || '0';
  const amountNum = parseFloat(amount);

  const getThankYouMessage = (amount: number) => {
    if (amount >= 5.00) {
      return {
        title: "Most Magnanimous Benefactor!",
        message: `"I never in my life saw anything more elegant than your generosity!" 
                 
                 Thanks to your munificent donation of $${amount.toFixed(2)}, the shades of Pemberley 
                 shall remain unpolluted for generations to come. Mr. Darcy himself could not have 
                 been more generous, and even Lady Catherine must admit this is a sum of considerable consequence!
                 
                 Your contribution will directly fund our most ambitious restoration projects, 
                 ensuring that the grandeur of Pemberley continues to inspire awe in all who visit.`,
        emoji: "🏛️✨",
        bgColor: "has-background-success-light",
        quote: '"Such I was, from eight to eight and twenty; and such I might still have been but for you, dearest, lovelest donor!"',
        image: "🎨🖼️" // Placeholder for future image
      };
    } else if (amount >= 0.50) {
      return {
        title: "Esteemed Patron of the Arts!",
        message: `"Your ladyship's patronage of $${amount.toFixed(2)} has been noted with the utmost gratitude!" 
                 
                 Lady Catherine de Bourgh herself would be pleased with such decisive action and proper 
                 understanding of one's duty to society. This contribution shows exactly the sort of 
                 resolve and good sense that built the great estates of England!
                 
                 Your support will help maintain our cultural programs and ensure that the finest 
                 traditions of English society continue to flourish.`,
        emoji: "👑💎",
        bgColor: "has-background-info-light",
        quote: '"I am not romantic, you know; I never was. But your donation has quite overcome me with its practicality and good sense."',
        image: "🦚🌹" // Placeholder for future image
      };
    } else {
      return {
        title: "Delightfully Practical Contributor!",
        message: `"What excellent boiled potatoes indeed!" 
                 
                 Your charming donation of $${amount.toFixed(2)} proves that even the smallest gestures 
                 can bring the greatest joy. Mrs. Bennet would be absolutely delighted with such 
                 thoughtful economy, and our cook shall prepare the finest potatoes in your honor!
                 
                 Though modest in sum, your contribution joins with others to create meaningful 
                 change. As Jane Austen knew well, it is often the small, consistent kindnesses 
                 that make the greatest difference.`,
        emoji: "🥔😄",
        bgColor: "has-background-warning-light",
        quote: '"Nobody can tell what I suffer! But it is always so. Those who do not complain are never pitied." - Unlike you, generous and uncomplaining soul!',
        image: "🍽️👩‍🍳" // Placeholder for future image
      };
    }
  };

  const thankYouContent = getThankYouMessage(amountNum);

  return (
    <Layout title={thankYouContent.title}>
      <div className="content">
        <div className={`box ${thankYouContent.bgColor}`}>
          <div className="has-text-centered mb-5">
            <div className="is-size-1 mb-4">{thankYouContent.emoji}</div>
            <div className="is-size-1 mb-4">{thankYouContent.image}</div>
          </div>
          
          <div className="content is-medium">
            {thankYouContent.message.split('\n').map((paragraph, index) => (
              <p key={index} className="mb-4">
                {paragraph.trim()}
              </p>
            ))}
          </div>
          
          <blockquote 
            className="is-italic my-6 p-4 has-text-centered" 
            style={{
              borderLeft: '4px solid #FDB902', 
              backgroundColor: 'rgba(255, 255, 255, 0.7)',
              borderRadius: '8px'
            }}
          >
            <p className="mb-3">{thankYouContent.quote}</p>
            <footer>
              <cite>- With heartfelt appreciation from all at Pemberley</cite>
            </footer>
          </blockquote>
        </div>
        
        <div className="box has-text-centered">
          <h3 className="title is-4 fancy-title mb-4">What Happens Next?</h3>
          <div className="columns is-centered">
            <div className="column is-8">
              <p className="mb-4">
                Your contribution has been received with the greatest appreciation. 
                You will receive a confirmation of your donation, and updates on how 
                your generosity is helping to preserve Pemberley for future generations.
              </p>
              
              <div className="buttons is-centered are-large">
                <Link to="/" className="button is-primary is-medium">
                  <span className="icon">🏠</span>
                  <span>Return to Pemberley</span>
                </Link>
                <Link to="/donation" className="button is-light is-medium">
                  <span className="icon">💝</span>
                  <span>Make Another Donation</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
        
        <div className="has-text-centered mt-5">
          <p className="is-size-6 is-italic">
            "The little things are infinitely the most important." 
            <br />
            <small>- Sir Arthur Conan Doyle (Wrong era, but the sentiment stands perfectly!)</small>
          </p>
        </div>
      </div>
    </Layout>
  );
};

export default ThankYou;