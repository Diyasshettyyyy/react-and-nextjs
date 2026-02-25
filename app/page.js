// // import Image from "next/image"
// // import img from './next.jpg'
// // import Link from "next/link"

// // export function UserData({name , role}){
// //   return(
// //     <div>
// //       <h3>{name}</h3>
// //       <h2>{role}</h2>
// //     </div>
// //   )
// // }
// // export default function page() {
// //   return (
// //     <div >
// //       <UserData name="diya" role="student"/>
// //     </div>
// //   )
// // }

// // import "./page.css";

// // export default function Page() {
// //   const books = [
// //     { title: "The Great Gatsby", author: "F. Scott Fitzgerald" },
// //     { title: "1984", author: "George Orwell" },
// //     { title: "To Kill a Mockingbird", author: "Harper Lee" }
// //   ];

// //   return (
// //     <div className="page">
// //       <h1>Book List</h1>

// //       <div className="bookContainer">
// //         {books.map((book, index) => (
// //           <BookCard
// //             key={index}
// //             title={book.title}
// //             author={book.author}
// //           />
// //         ))}
// //       </div>
// //     </div>
// //   );
// // }

// // function BookCard({ title, author }) {
// //   return (
// //     <div className="bookCard">
// //       <h3>Title: {title}</h3>
// //       <p>Author: {author}</p>
// //     </div>
// //   );
// // }


// // 'use client';
// // import {useState} from 'react';

// // import React from 'react'

// // export default function page (){
// //   const [txt,setTxt]=useState('hello')
// //   const changeText =()=>{
// //     setTxt('heiii')
// // }
// //   return(
// //     <div ><h2 onclick ={changeText}>{`value ${txt}`}</h2> </div>
// //   )
// // }

// // 'use client';
// // import { useState } from "react";
// // export default function Page(){
// //   const[color,setColor]=useState("red");
// //   const[count,setCount]=useState(0);

// //   return (
// //    <div style ={{backgroundColor:color,padding:"20px"}}>
// //     <p >{`clicked ${count} times`}</p>
// //     <button onClick={() => setCount(c=>c + 1)}>
// //         here
// //       </button>
// //       <br></br>
// //     <button onClick={()=>setColor("purple")}>
// //       <br></br>change the bg
// //     </button>
// //    </div>
// //   );
// // }

// //1
// // 'use client';
// // import {useState} from 'react';
// // import React from 'react'

// // export default function page (){
// //   const [name,setName]=useState('diya');
// //   return(
// //     <div ><h2>{`hello ${name}`}</h2> </div>
// //   )
// // }

// //2
// // 'use client';
// // import {useState} from 'react';
// // import React from 'react'
// // import "./button.css"
// // export default function page (){
// //   const[count,setCount]=useState(0);
// //   return(
// //     <div style={{padding:"20px"}} >
// //       <p >{`count : ${count}`}</p>
// //       <button className="btn" onClick={() => setCount(c=>c + 1)}>
// //         click here
// //       </button>
// //        </div>
// //   )
// // }

// //3
// // 'use client';
// // import "./button.css"
// // import { useState } from "react";

// // export default function Page() {
// //   const [show, setShow] = useState(false);

// //   return (
// //     <div style={{ padding: "20px" }}>
// //       <button className="btn" onClick={() => setShow(prev => !prev)}>
// //         toggle messsge
// //       </button>

// //       {show && <p>Welcome participants!</p>}
// //     </div>
// //   );
// // }


// //4
// // 'use client';
// // import "./button.css"
// // import { useState } from "react";
// // export default function Page(){
// //   const[color,setColor]=useState("red");
// //   return (
// //    <div style ={{backgroundColor:color,padding:"20px"}}>
// //     <button className ='btn' onClick={()=>setColor("yellow")}>
// //       <br></br>change the bg
// //     </button>
// //    </div>
// //   );
// // }


// //5
// // 'use client';
// // import {useState} from 'react';
// // import React from 'react'
// // import "./button.css"
// // export default function page (){
// //   const[count,setCount]=useState(0);
// //   return(
// //     <div style={{padding:"20px"}} >
// //       <button className="btn" onClick={() => setCount(c=>c + 1)}>
// //        <p >{`❤️ : ${count}`}</p>
// //       </button>
// //        </div>
// //   )
// // }


// //6
// // 'use client';
// // import { useState } from "react";
// // export default function Page() {
// //   const [text, setText] = useState("");

// //   return (
// //     <div >
// //       <textarea
// //         placeholder="Type something..."
// //         value={text}
// //         onChange={(e) => setText(e.target.value)}
// //       />
// //       <p >
// //         Characters: {text.length}
// //       </p>
// //     </div>
// //   );
// // }

// //7
// // 'use client';
// // import { useState } from "react";

// // export default function Page() {
// //   const [age, setAge] = useState("");

// //   return (
// //     <div>
// //       <textarea
// //         placeholder="Enter the age"
// //         value={age}
// //         onChange={(e) => setAge(e.target.value)}
// //       />

// //       {age !== "" && (
// //         <p>{Number(age) >= 18 ? "Adult" : "Minor"}</p>
// //       )}
// //     </div>
// //   );
// // }

// //8
// // 'use client';
// // import { useState } from "react";

// // export default function Page() {
// //   const [password, setPassword] = useState("");
// //   const [showPassword, setShowPassword] = useState(false);

// //   return (
// //     <div >
// //       <input
// //         type={showPassword ? "text" : "password"}
// //         className="input"
// //         placeholder="Enter password"
// //         value={password}
// //         onChange={(e) => setPassword(e.target.value)}
// //       />

// //       <button onClick={() => setShowPassword(prev => !prev)}
// //       >
// //         {showPassword ? "Hide" : "Show"}
// //       </button>
// //     </div>
// //   );
// // }

// //9
// // 'use client';
// // import { useState } from "react";

// // export default function Switch() {
// //   const [isOn, setIsOn] = useState(false);

// //   return (
// //     <div >
// //       <button
// //         className={`switch ${isOn ? "on" : "off"}`}
// //         onClick={() => setIsOn(prev => !prev)}
// //       >
// //         {isOn ? "ON" : "OFF"}
// //       </button>
// //     </div>
// //   );
// // }

// //10
// 'use client';
// import { useState } from "react";

// export default function Counter() {
//   const [count, setCount] = useState(0);

//   return (
//     <div>
//       <h2>Count: {count}</h2>

//       <div >
//         <button onClick={() => setCount(c => c + 1)}>+</button><br></br>
//         <button onClick={() => setCount(c => c - 1)}>-</button><br></br>
//         <button onClick={() => setCount(0)}>Reset</button>
//       </div>
//     </div>
//   );
// }

//11
// 'use client';
// import { useState } from "react";

// export default function Page() {
//   const [task, setTask] = useState("");
//   const [tasks, setTasks] = useState([]);

//   const addTask = () => {
//     if (task.trim() === "") return;
//     setTasks(prev => [...prev, task]);
//     setTask("");
//   };

//   return (
//     <div style={{ padding: "20px", fontFamily: "Arial" }}>
//       <h2>Simple To-Do List</h2>

//       <input
//         type="text"
//         placeholder="Enter task"
//         value={task}
//         onChange={(e) => setTask(e.target.value)}
//       />

//       <button onClick={addTask} style={{ marginLeft: "10px" }}>
//         Add
//       </button>

//       <ul>
//         {tasks.map((t, index) => (
//           <li key={index}>{t}</li>
//         ))}
//       </ul>
//     </div>
//   );
// }

//12
// 'use client';
// import { useState } from "react";

// export default function Page() {
//   const [quantity, setQuantity] = useState(0);

//   return (
//     <div style={{ padding: "20px", fontFamily: "Arial" }}>
//       <h2>Product: Headphones</h2>

//       <button onClick={() => setQuantity(q => q + 1)}>
//         +
//       </button>

//       <p>Quantity: {quantity}</p>
//     </div>
//   );
// }

//13
// 'use client';
// import { useState } from "react";

// export default function Page() {
//   const [darkMode, setDarkMode] = useState(false);

//   const pageStyle = {
//     minHeight: "100vh",
//     padding: "20px",
//     backgroundColor: darkMode ? "#222" : "#f2f2f2",
//     color: darkMode ? "#ffffff" : "#000000",
//     fontFamily: "Arial"
//   };

//   return (
//     <div style={pageStyle}>
//       <h2>Theme Toggle</h2>

//       <button onClick={() => setDarkMode(d => !d)}>
//         Switch to {darkMode ? "Light" : "Dark"} Mode
//       </button>

//       <p>This is {darkMode ? "Dark" : "Light"} Mode</p>
//     </div>
//   );
// }

//14
//  'use client';
// import { useState } from "react";
// import "./button.css"
// export default function Page() {
//   const [result, setResult] = useState("");
//   return (
//     <div style={{ padding: "20px", fontFamily: "Arial" }}>
//       <h2>Simple Quiz</h2>
//       <p>React is a _____ library.</p>
//       <button  className="btn" onClick={() => setResult("wrong")}>
//         Backend
//       </button>
//       <button className="btn"
//         onClick={() => setResult("correct")}
//         style={{ marginLeft: "10px" }}
//       >
//         Frontend
//       </button>

//       {result && (
//         <p style={{ marginTop: "10px", fontWeight: "bold" }}>
//           {result === "correct" ? "Correct " : "Wrong "}
//         </p>
//       )}
//     </div>
//   );
// }

//15
'use client';
import { useState } from "react";
export default function Page() {
  const [count1, setCount1] = useState(0);
  const [count2, setCount2] = useState(0);
  const [count3, setCount3] = useState(0);
  return (
    <div >
      <h2>Multiple Counters</h2>

      <div>
        <button onClick={() => setCount1(c => c + 1)}>
          Counter 1: {count1}
        </button>
      </div>
      <div >
        <button onClick={() => setCount2(c => c + 1)}>
          Counter 2: {count2}
        </button>
      </div>
      <div>
        <button onClick={() => setCount3(c => c + 1)}>
          Counter 3: {count3}
        </button>
      </div>
    </div>
  );
}


