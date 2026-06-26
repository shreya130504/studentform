import { Routes, Route } from "react-router-dom";
import Navbar from "./Componenets/Navbar";
import ContactForm from "./Pages/Contactform";
import SignupForm from "./Pages/Signupform";
import FeedbackForm from "./Pages/Feedbackform";

function App() {
  return (
    <div className="min-h-screen bg-linear-to-br from-slate-950 via-indigo-950 to-slate-900">
      <Navbar />

      <div className="flex justify-center items-center px-4 py-10">
        <Routes>
          <Route path="/" element={<ContactForm />} />
          <Route path="/contact" element={<ContactForm />} />
          <Route path="/signup" element={<SignupForm />} />
          <Route path="/feedback" element={<FeedbackForm />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;