// "use client";
// import { GoogleGenerativeAI } from "@google/generative-ai";
// import { useState } from "react";

// const genAi = new GoogleGenerativeAI("AIzaSyARWSLJFoX7W5akxzZlE5j36YZJcUgyjOc");

// const ai = genAi.getGenerativeModel({ model: "gemini-2.0-flash" });
// export default function Page() {
//   const [name, setName] = useState("");
//   const [systemPrompt, setsystemPrompt] = useState("");
//   const createdChar = fetch("http://localhost:3000/api/character", {
//     method: "POST",
//     body: JSON.stringify({
//       name: "",
//       systemPrompt: "",
//     }),
//   });

//   return (
//     <div>
//       <div></div>
//       <input placeholder="name ai" value={name}></input>
//       <input placeholder="systemPrompt" value={systemPrompt}></input>
//     </div>
//   );
// }
