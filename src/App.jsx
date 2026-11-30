import { Routes, Route, Navigate } from "react-router-dom";

import SignIn from "./Components/SignIn";
import Signup from "./Components/Signup";
import DashBoard from "./Components/DashBoard";
import ProctectedRoute from "./Components/ProctectedRoute";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/signin" />} />
      <Route path="/signin" element={<SignIn />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/dashboard" 
      element={
      <ProctectedRoute>
        <DashBoard/>
      </ProctectedRoute>
      }/>
  
    </Routes>
  );
}

export default App;
