import React, { useState } from "react";
import { RxCross2 } from "react-icons/rx";
function Questions() {
    const [activeIndex,setActiveIndex] = useState(null)
    const handleTogle = (index) => {
        setActiveIndex((prevIndex)=>(prevIndex=== index?null:index))
    } 
  const questionAns = [
    {
      question: "What is Movieflix",
      answer:
        "Movieflix is a subscription-based streaming service that allows users to watch a wide variety of TV shows, movies, and documentaries on an internet-connected device.",
    },
    {
      question: "Why Movieflix is important?",
      answer:
        "Movieflix's importance lies in its ability to disrupt traditional entertainment models, its commitment to original content, and its technological innovations.",
    },
    {
      question: "Where to find Movieflix subscriptions",
      answer:
        "To find Movieflix subscriptions, you can visit the official Movieflix website or the Movieflix Help Center.",
    },
    {
      question: "What devices support Movieflix? ",
      answer:"Movieflix is available on almost every device that can connect to the internet, including smart TVs, streaming players, game consoles, smartphones, tablets, and computers.",
    },
    
  ];
  return (
    <div id="questions" className="py-10 h-screen">
      <div className="text-2xl font-bold">Frequently Asked Questions</div>
      {questionAns.map((item,index)=>{
        return(
            <div>
        <div onClick={()=>handleTogle(index)} className="cursor-pointer text-2xl bg-gray-800 p-5 flex items-center justify-between px-10 mt-3">
          <div className="">{item.question}</div>
          <div className="text-5xl duration-500 ">
            {activeIndex === index ? "x" : "+"}
          </div>
        </div>
        <div className={`bg-gray-800 overflow-hidden text-xl ${activeIndex === index ? "max-h-[500px]" : "max-h-0"} duration-500 px-5 mt-1`}>
          {item.answer}
        </div>
      </div>
        )
      })}
    </div>
  );
}

export default Questions;
