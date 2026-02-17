import { Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Batches from "./pages/Batches";
import BatchDetails from "./pages/BatchDetails";
import Students from "./pages/Students";
import AdminCreateStudent from "./pages/AdminCreateStudent";
import AdminCreateBatch from "./pages/AdminCreateBatch";
import Enrollments from "./pages/Enrollments";
//import Attendance from "./pages/Attendance"; 
import HomeworkCreate from "./pages/HomeworkCreate";
import ProtectedRoute from "./auth/ProtectedRoute";
import RoleGate from "./components/RoleGate";
import Attendance from "./pages/Attendance";

import Fees from "./pages/Fees";
import ParentPayments from "./pages/ParentPayments";
import AdminPaymentsAudit from "./pages/AdminPaymentsAudit";
import Notifications from "./pages/Notifications";

function AdminOnly({ children }) {
  return <RoleGate allow={["ADMIN"]}>{children}</RoleGate>;
}

function TeacherOrAdmin({ children }) {
  return <RoleGate allow={["ADMIN", "TEACHER"]}>{children}</RoleGate>;
}

function ParentOnly({ children }) {
  return <RoleGate allow={["PARENT"]}>{children}</RoleGate>;
}

function AdminOnlyPage({ children }) {
  return <RoleGate allow={["ADMIN"]}>{children}</RoleGate>;
}

export default function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <Batches />
            </ProtectedRoute>
          }
        />
        <Route
          path="/batches/:id"
          element={
            <ProtectedRoute>
              <BatchDetails />
            </ProtectedRoute>
          }
        />

        <Route path="/login" element={<Login />} />

        <Route path="/dashboard" element={
          <ProtectedRoute><Dashboard /></ProtectedRoute>
        } />

        <Route path="/students" element={
          <ProtectedRoute><Students /></ProtectedRoute>
        } />

        <Route path="/enrollments" element={
          <ProtectedRoute><Enrollments /></ProtectedRoute>
        } />

        <Route path="/attendances" element={
          <ProtectedRoute><Attendance /></ProtectedRoute>
        } />

        <Route path="/fees" element={
          <ProtectedRoute>
            <TeacherOrAdmin><Fees /></TeacherOrAdmin>
          </ProtectedRoute>
        } />

        <Route path="/parent/payments" element={
          <ProtectedRoute>
            <ParentOnly><ParentPayments /></ParentOnly>
          </ProtectedRoute>
        } />

        <Route path="/admin/payments-audit" element={
          <ProtectedRoute>
            <AdminOnlyPage><AdminPaymentsAudit /></AdminOnlyPage>
          </ProtectedRoute>
        } />

        <Route path="/notifications" element={
          <ProtectedRoute><Notifications /></ProtectedRoute>
        } />

        <Route path="/homework/create" element={
          <ProtectedRoute>
            <TeacherOrAdmin><HomeworkCreate /></TeacherOrAdmin>
          </ProtectedRoute>
        } />

        <Route path="/admin/create-student" element={
          <ProtectedRoute>
            <AdminOnly><AdminCreateStudent /></AdminOnly>
          </ProtectedRoute>
        } />

        <Route path="/admin/create-batch" element={
          <ProtectedRoute>
            <AdminOnly><AdminCreateBatch /></AdminOnly>
          </ProtectedRoute>
        } />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}