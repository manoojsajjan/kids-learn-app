import { Routes, Route } from "react-router-dom";
// import Home from "../pages/Home";
import Navbar from "./components/Navbar";
import Alphabets from "./components/Alphabets";
import Home from "./components/Home";
import Numbers from "./components/Number";
import Animals from "./components/Animals";
import Colors from "./components/Colors";
import Quiz from "./components/Quize";
import Dashboard from "./components/Dashboard";

const  App=()=> {
  return (
    <>
     <Navbar/>
    <Routes>
      <Route path="/" element={<Dashboard/>}/>
      <Route path="/alphabets" element={<Alphabets/>}/>
      <Route path="/numbers" element={<Numbers/>}/>
      <Route path="/animals" element={<Animals/>}/>
      <Route path="/colors" element={<Colors/>}/>
      <Route path="/quiz" element={<Quiz/>}/>
    </Routes>
    </>
  );
}


// import { Routes, Route } from "react-router-dom";
// import Home from "../pages/Home";
// import Alphabets from "../pages/Alphabets";
// import Numbers from "../pages/Numbers";
// import Animals from "../pages/Animals";
// import Colors from "../pages/Colors";
// import Quiz from "../pages/Quiz";

// export default function AppRoutes() {
//   return (
//     <Routes>
//       <Route path="/" element={<Home />} />
//       <Route path="/alphabets" element={<Alphabets />} />
//       <Route path="/numbers" element={<Numbers />} />
//       <Route path="/animals" element={<Animals />} />
//       <Route path="/colors" element={<Colors />} />
//       <Route path="/quiz" element={<Quiz />} />
//     </Routes>
//   );
// }



export default App