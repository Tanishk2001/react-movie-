import { useState } from "react";
import bgimg from "../assets/bannerbg.jpg";
import trend1 from "../assets/trend1.webp";
// import { sendSignUpEmail } from "../utils/emailjs"; // Uncomment when EmailJS is configured

const Nav = ({ onSignInClick, isUserSignedIn, onSignOut }) => {
  const [email, setEmail] = useState("");
  const [emailLoading, setEmailLoading] = useState(false);
  const [emailMessage, setEmailMessage] = useState("");
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  const handleGetStarted = async (e) => {
    e.preventDefault();
    setEmailMessage("");

    if (!email) {
      setEmailMessage("Please enter an email address");
      return;
    }

    if (!email.includes("@")) {
      setEmailMessage("Please enter a valid email");
      return;
    }

    setEmailLoading(true);

    try {
      // EmailJS implementation (uncomment when configured):
      // const result = await sendSignUpEmail(email);
      // setEmailMessage(result.message);
      // if (result.success) {
      //   setEmail("");
      //   setTimeout(() => setEmailMessage(""), 3000);
      // }
      
      // Demo mode: Show success message
      setEmailMessage("✓ Email feature coming soon! (Demo mode)");
      setEmail("");
      setTimeout(() => setEmailMessage(""), 3000);
    } catch (err) {
      console.error("Email send error:", err);
      setEmailMessage("Failed to send email. Please check your configuration.");
    }

    setEmailLoading(false);
  };

  return (
    <>
      <div className="px-30 py-5 bg-black text-white z-10">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{ backgroundImage: `url(${bgimg})` }}
        ></div>
        <div className="relative z-0">
          <div className="flex justify-between items-center">
            <div className="text-4xl font-bold text-red-600">MOVIEFLIX</div>
            <div className=" flex">
              <div>
                <select
                  className="pr-25 border p-1 mr-2 border-gray-500"
                  name=""
                  id=""
                >
                  <option className="text-black" value="English">
                    English
                  </option>
                  <option className="text-black" value="Other">
                    Other
                  </option>
                </select>
              </div>
              {isUserSignedIn ? (
                <div className="relative">
                  <button
                    onClick={() => setShowProfileMenu(!showProfileMenu)}
                    className="rounded-full overflow-hidden border-2 border-red-600 hover:border-red-400 transition w-10 h-10"
                  >
                    <img src={trend1} alt="Profile" className="w-full h-full object-cover" />
                  </button>
                  {showProfileMenu && (
                    <div className="absolute right-0 mt-2 w-48 bg-gray-900 rounded-lg shadow-lg z-50 border border-gray-700">
                      <p className="px-4 py-2 text-sm text-gray-400">
                        {localStorage.getItem("userEmail") || "User"}
                      </p>
                      <hr className="border-gray-700" />
                      <button
                        onClick={() => {
                          onSignOut();
                          setShowProfileMenu(false);
                        }}
                        className="w-full text-left px-4 py-2 hover:bg-gray-800 text-red-400 hover:text-red-300"
                      >
                        Sign Out
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <button 
                  onClick={onSignInClick}
                  className="bg-red-600 px-5 py-1 rounded hover:bg-red-700 transition"
                >
                  Sign In
                </button>
              )}
            </div>
          </div>
          <div className="py-30 flex flex-col items-center ">
            <div className="text-6xl font-bold w-150 text-center ">
              Unlimited films, series and more
            </div>
            <div className="py-5 font-bold text-[18px]">
              Starts at NOK 99. Cancel at any time.
            </div>
            <p>
              Ready to watch? Enter your email to create or restart your
              membership.
            </p>
            <div className="py-5">
              <input
                className="border p-2 border-gray-500 pr-30 mr-5 text-black"
                type="email"
                placeholder="Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <button 
                onClick={handleGetStarted}
                disabled={emailLoading}
                className="bg-red-600 p-2 px-5 rounded hover:bg-red-700 transition disabled:opacity-50"
              >
                {emailLoading ? "Sending..." : "Get Started"}
              </button>
            </div>
            {emailMessage && (
              <p className={`mt-2 ${emailMessage.includes("successfully") ? "text-green-400" : "text-red-400"}`}>
                {emailMessage}
              </p>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default Nav;
