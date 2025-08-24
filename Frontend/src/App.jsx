import React, { useEffect, useState } from "react";
import { Route, Routes } from 'react-router';
import HomePage from "./pages/HomePage.jsx";
import SignupPage from "./pages/SignupPage.jsx";
import CallPage from "./pages/CallPage.jsx";
import ChatPage from "./pages/ChatPage.jsx";
import Notifications from "./pages/Notifications.jsx";
import LoginPage from "./pages/LoginPage.jsx";
import OnboardingPage from "./pages/OnboardingPage.jsx";
import { Toaster } from "react-hot-toast";
import { useQuery } from "@tanstack/react-query";
import { axiosInstance } from "./lib/axios.js";
const App = () => {
  //tanstack query
  const {data, isLoading, error,} = useQuery({queryKey:["todos"],
    queryFn: async() => {

      const res = await axiosInstance.get("/auth/me");
      return res.data;
    },
  });
  console.log(data);
  

  return (
    <div className="h-screen" data-theme="night">
      <Routes>
        <Route path='/' element={<HomePage />} />
        <Route path='/signup' element={<SignupPage />} />
        <Route path='/login' element={<LoginPage />} />
        <Route path='/notifications' element={<Notifications />} />
        <Route path='/onboarding' element={<OnboardingPage />} />
        <Route path='/call' element={<CallPage />} />
        <Route path='/chat' element={<ChatPage />} />
      </Routes>
      <Toaster />
    </div>
  );
}

export default App;

