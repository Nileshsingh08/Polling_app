import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import CreatePoll from "./components/CreatePoll";
import RegisterVote from "./components/RegisterVote";
import ViewResult from "./components/ViewResult";

function App() {
  return (
    <BrowserRouter>
      <header>
        <Link to="/">CreatePoll  || </Link>
        <Link to="/register-vote">Register Vote   || </Link>
        <Link to="/view-result">View Result</Link>
      </header>

      <Routes>
        <Route path="/" element={<CreatePoll />} />
        <Route path="/register-vote" element={<RegisterVote />} />
        <Route path="/view-result" element={<ViewResult />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
