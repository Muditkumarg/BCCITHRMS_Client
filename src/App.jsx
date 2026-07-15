import { lazy, Suspense } from "react";

let Login = lazy(() => import("./Component/LoginPage/Login"));
// Admin Route
import Pannel from "./Component/Admin/Pannel";
import SignUp from "./Component/SignUpPage/SignUp";
import Dashboard from "./Component/Admin/Dashboard";
import Employees from "./Component/Admin/Pages/Employees";
import Attenadnce from "./Component/Admin/Pages/Attenadnce";
import LeaveReaquest from "./Component/Admin/Pages/LeaveReaquest";
import PayRoll from "./Component/Admin/Pages/PayRoll";
import Performance from "./Component/Admin/Pages/Performance";
import Reports from "./Component/Admin/Pages/Reports";
import Setting from "./Component/Admin/Pages/Setting";
import RequireAuth from "./Component/RequireAuth";

// Employee Route
import EmployeePannel from "./Component/Employee_Panel/EmployeePannel";
import EmployeeDash from "./Component/Employee_Panel/Pages/EmployeeDash";
import MyProfile from "./Component/Employee_Panel/Pages/MyProfile";
import { BrowserRouter, Routes, Route } from "react-router-dom";

function App() {
  return (
    <>
      <Suspense fallback={<div>Loading...</div>}>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Login />} />
            <Route path="/signup" element={<SignUp />} />
            <Route
              path="/pannel"
              element={
                <RequireAuth>
                  <Pannel />
                </RequireAuth>
              }
            >
              <Route index element={<Dashboard />} />
              <Route path="dashboard" element={<Dashboard />} />
              <Route path="employees" element={<Employees />} />
              <Route path="attendance" element={<Attenadnce />} />
              <Route path="leave/request" element={<LeaveReaquest />} />
              <Route path="pay/roll" element={<PayRoll />} />
              <Route path="performance" element={<Performance />} />
              <Route path="reports" element={<Reports />} />
              <Route path="setting" element={<Setting />} />
            </Route>
            <Route path="/employee" element={<EmployeePannel />}>
              <Route index element={<Dashboard />} />
              <Route path="profile" element={<MyProfile />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </Suspense>
    </>
  );
}

export default App;
