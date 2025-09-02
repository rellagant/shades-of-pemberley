import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Donation from "./pages/Donation";
import ThankYou from "./pages/ThankYou";

function App() {
    return ( <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/donation" element={<Donation />} />
          <Route path="/thank-you" element={<ThankYou />} />
        </Routes>
      </div>
    </Router>);
}

export default App;
