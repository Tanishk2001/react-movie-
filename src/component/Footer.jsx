import React from "react";

function Footer() {
  const handleQuestionClick = () => {
    const element = document.getElementById('questions');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleContactClick = () => {
    const element = document.getElementById('subscription');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="pb-20 text-[16px] text-gray-400">
    <div className="  underline">
      <div className="mb-10">
        <span onClick={handleQuestionClick} className="cursor-pointer hover:text-white transition">Questions?</span>
        {' '}<span onClick={handleContactClick} className="cursor-pointer hover:text-white transition">Contact us.</span>
      </div>
      <div className="flex justify-between">
        <div className="w-[200px] list-none">
          <li onClick={handleQuestionClick} className="cursor-pointer hover:text-white transition">FAQ</li>
          <li>Help Centre</li>
          <li>Account</li>
          <li>Media</li>
        </div>
        <div className="w-[200px] list-none">
          <li onClick={handleQuestionClick} className="cursor-pointer hover:text-white transition">FAQ</li>
          <li>Help Centre</li>
          <li>Account</li>
          <li>Media</li>
        </div>
        <div className="w-[200px] list-none">
          <li>Investor</li>
          <li>Jobs</li>
          <li>Ways to watch</li>
          <li>Terms of Use</li>
          <li>Privacy</li>
        </div>
        <div className="w-[200px] list-none">
          <li onClick={handleQuestionClick} className="cursor-pointer hover:text-white transition">FAQ</li>
          <li>Cookie</li>
          <li>Corporate</li>
          <li>Speed Test</li>
          <li>Legal Notices</li>
        </div>
      </div>

      <div>
        <select className="text-white border border-gray-500 py-1 px-2 pr-20 my-5 rounded" name="" id="">
            <option className="text-black" value="English">English</option>
            <option className="text-black" value="Other">Other</option>
        </select>
      </div>

      
    </div>
    <div className=" mt-10">
        <div>Movieflix India</div>
        <div className="text-[12px]">
          This page is protected by Google reCAPTCHA to ensure you're not a bot.
          <span className="text-blue-500 underline">Learn more</span>.
        </div>
      </div>
      </div>
  );
}

export default Footer;
