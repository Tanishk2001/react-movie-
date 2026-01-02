import { useState } from "react";
import { AiOutlineClose } from "react-icons/ai";
// import { sendSignInConfirmation } from "../utils/emailjs"; // Uncomment when EmailJS is configured

const SignIn = ({ isOpen, onClose, onSignInSuccess }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleSignIn = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    // Basic validation
    if (!email || !password) {
      setError("Please fill in all fields");
      setLoading(false);
      return;
    }

    if (!email.includes("@")) {
      setError("Please enter a valid email");
      setLoading(false);
      return;
    }

    try {
      // EmailJS implementation (uncomment when configured):
      // const result = await sendSignInConfirmation(email);
      
      // Simulate sign in
      localStorage.setItem("userToken", "demo-token-" + Date.now());
      localStorage.setItem("userEmail", email);
      
      // Call success callback to update parent state
      if (onSignInSuccess) {
        onSignInSuccess();
      }
      
      setEmail("");
      setPassword("");
      onClose();
      alert("✓ Sign in successful! (Demo mode - email confirmation disabled)");
    } catch (err) {
      setError("An error occurred. Please try again.");
      console.error("Sign in error:", err);
    }

    setLoading(false);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-gray-900 p-8 rounded-lg w-96 relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-white text-2xl"
        >
          <AiOutlineClose />
        </button>

        <h2 className="text-3xl font-bold text-white mb-6">Sign In</h2>

        <form onSubmit={handleSignIn}>
          <div className="mb-4">
            <label className="block text-white mb-2">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-2 bg-gray-800 text-white border border-gray-600 rounded focus:outline-none focus:border-red-600"
              placeholder="Enter your email"
            />
          </div>

          <div className="mb-4">
            <label className="block text-white mb-2">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-2 bg-gray-800 text-white border border-gray-600 rounded focus:outline-none focus:border-red-600"
              placeholder="Enter your password"
            />
          </div>

          {error && <p className="text-red-500 mb-4">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-red-600 text-white py-2 rounded font-bold hover:bg-red-700 disabled:opacity-50"
          >
            {loading ? "Signing In..." : "Sign In"}
          </button>
        </form>

        <p className="text-gray-400 text-center mt-4">
          Don't have an account?{" "}
          <span className="text-red-600 cursor-pointer hover:underline">
            Sign Up
          </span>
        </p>
      </div>
    </div>
  );
};

export default SignIn;
