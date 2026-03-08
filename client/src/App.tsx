import { Route, Routes } from "react-router";
import Login from "./pages/Login";
import AgentDashboard from "./pages/AgentDashboard";
import AdminDashboard from "./pages/AdminDashboard";
import NewReport from "./pages/NewReport";
import MyReports from "./pages/MyReports";
import CSVUpload from "./pages/CSVUpload";
import Users from "./pages/Users";
import Reports from "./pages/Reports";

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login/>}/>
      <Route path="/agent/deshboard" element={<AgentDashboard/>}/>
      <Route path="/admin/deshboard" element={<AdminDashboard/>}/>
      <Route path="/new_report" element={<NewReport/>}/>
      <Route path="/my_reports" element={<MyReports/>}/>
      <Route path="/upload" element={<CSVUpload/>}/>
      <Route path="/users" element={<Users/>}/>
      <Route path="/reports" element={<Reports/>}/>
    </Routes>
  )
}
