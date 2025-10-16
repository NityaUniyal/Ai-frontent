import { useState } from 'react'
import './App.css'
import axios from 'axios';

function App() {
  const [question, setQuestion] = useState("")
  const [answer, setAnswer] = useState("")

  async function generateResponse(){
    setAnswer("Generating response...");
   const response = await axios({
      url : "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=AIzaSyA03syFvDlKQpxw3oh6-mUpwJz0gd5Hr_Y",
      method : "POST",
      data : {
    contents: [
      {
        "parts": [
          {
            "text":  question }] },
    ],
  },
    });

  setAnswer(response['data']['candidates'][0]['content']['parts'][0]['text']);
  } 

  return (
<>
  <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 p-6">

    <h1 className="text-4xl font-bold text-gray-800 mb-6 px-6 py-3 rounded-lg bg-white shadow-md hover:shadow-xl transition-shadow duration-300">
      Chat AI 🤖
    </h1>

    <div className="w-full max-w-xl bg-white rounded-xl shadow-lg p-4 flex flex-col space-y-4 animate-fadeIn">
      <textarea
        value={question}
        onChange={(e) => setQuestion(e.target.value)}
        placeholder="Ask me anything..."
        className="w-full h-32 p-4 rounded-lg border border-gray-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none shadow-inner resize-none text-gray-700 bg-gray-50 transition duration-200"
      ></textarea>

      <button
        onClick={generateResponse}
        className="self-center px-6 py-3 bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-semibold rounded-lg shadow-md hover:from-purple-500 hover:to-indigo-500 hover:scale-105 transition transform duration-300"
      >
        Generate Response
      </button>

      <div className="bg-gray-100 rounded-lg p-4 shadow-inner text-gray-800 min-h-[80px]">
        {answer || "Your AI answer will appear here..."}
      </div>
    </div>

  </div>
</>

  )
}

export default App
