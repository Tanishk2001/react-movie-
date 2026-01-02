import { useState, useEffect } from "react";
import Footer from "./component/Footer";
import Nav from "./component/Nav";
import Questions from "./component/Questions";
import Reasons from "./component/Reasons";
import Subscription from "./component/Subscription";
import Trends from "./component/Trends";
import SignIn from "./component/SignIn";
// import { initEmailJS } from "./utils/emailjs"; // Uncomment when EmailJS is configured

const App = () => {
  const [isSignInOpen, setIsSignInOpen] = useState(false);
  const [isUserSignedIn, setIsUserSignedIn] = useState(false);

  useEffect(() => {
    // Initialize EmailJS when app loads (configure with your EmailJS credentials)
    // initEmailJS();

    // Check if user is already signed in (from localStorage)
    const userToken = localStorage.getItem("userToken");
    if (userToken) {
      setIsUserSignedIn(true);
    }
  }, []);

  const handleSignIn = () => {
    setIsUserSignedIn(true);
  };

  const handleSignOut = () => {
    localStorage.removeItem("userToken");
    localStorage.removeItem("userEmail");
    setIsUserSignedIn(false);
  };

  return (
    <div className="bg-black px-30 text-white">
      <Nav 
        onSignInClick={() => setIsSignInOpen(true)}
        isUserSignedIn={isUserSignedIn}
        onSignOut={handleSignOut}
      />
      <Trends/>
      <Reasons />
      <Questions />
      <Subscription/>
      <Footer />
      <SignIn 
        isOpen={isSignInOpen} 
        onClose={() => setIsSignInOpen(false)}
        onSignInSuccess={handleSignIn}
      />
    </div>
  );
};

export default App;
