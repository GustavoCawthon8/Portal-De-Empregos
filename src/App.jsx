import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Option from "./components/option/Option";
import Register from "./pages/auth/Register";
import Login from "./pages/auth/Login";
import Home from "./pages/home/Home";
import PrivateRouter from "./components/private/PrivateRouter";
import VagasEmprego from "./pages/home/VagasEmprego";
import JobDetail from "./pages/jobs/JobDetail";
import MyJobs from "./pages/jobs/MyJobs";
import JobForm from "./pages/jobs/JobForm";

const App = () => {
  return (
    <BrowserRouter>
        <Routes>
          <Route path="/" element={<Option />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/vagas" element={<VagasEmprego />} />
          <Route path="/vagas/:id" element={<JobDetail />} />

          <Route path="/my-jobs" element={
          <PrivateRouter>
              <MyJobs />
          </PrivateRouter>}/>

          <Route path="/jobs/new" element={
          <PrivateRouter>
              <JobForm />
          </PrivateRouter>}/>

          <Route path="/jobs/edit/:id" element={
          <PrivateRouter>
              <JobForm />
          </PrivateRouter>}/>

          <Route path="/home" element={
          <PrivateRouter>
              <Home></Home>
          </PrivateRouter>}/>
        </Routes>
    </BrowserRouter>
  );
};

export default App;