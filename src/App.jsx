import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";

import AdminDashboard from "./pages/AdminDashboard";
import StudentDashboard from "./pages/StudentDashboard";

import CreateQuiz from "./pages/CreateQuiz";
import AddQuestion from "./pages/AddQuestion";
import ViewQuizzes from "./pages/ViewQuizzes";
import ViewStudents from "./pages/ViewStudents";
import ViewAttempts from "./pages/ViewAttempts";

import AttemptQuiz from "./pages/AttemptQuiz";
import MyResults from "./pages/MyResults";
import Profile from "./pages/Profile";

import ProtectedRoute from "./components/ProtectedRoute";
import QuizManagement from "./pages/QuizManagement";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Public Routes */}
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Admin Routes */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute allowedRole="ADMIN">
              <AdminDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/create-quiz"
          element={
            <ProtectedRoute allowedRole="ADMIN">
              <CreateQuiz />
            </ProtectedRoute>
          }
        />

        <Route
          path="/add-question"
          element={
            <ProtectedRoute allowedRole="ADMIN">
              <AddQuestion />
            </ProtectedRoute>
          }
        />

        <Route
          path="/students"
          element={
            <ProtectedRoute allowedRole="ADMIN">
              <ViewStudents />
            </ProtectedRoute>
          }
        />

        <Route
          path="/attempts"
          element={
            <ProtectedRoute allowedRole="ADMIN">
              <ViewAttempts />
            </ProtectedRoute>
          }
        />

        {/* Student Routes */}
        <Route
          path="/student"
          element={
            <ProtectedRoute allowedRole="STUDENT">
              <StudentDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/quizzes"
          element={
            <ProtectedRoute allowedRole="STUDENT">
              <ViewQuizzes />
            </ProtectedRoute>
          }
        />

        <Route
          path="/attempt-quiz"
          element={
            <ProtectedRoute allowedRole="STUDENT">
              <AttemptQuiz />
            </ProtectedRoute>
          }
        />

        <Route
          path="/results"
          element={
            <ProtectedRoute allowedRole="STUDENT">
              <MyResults />
            </ProtectedRoute>
          }
        />

        <Route
          path="/profile"
          element={
            <ProtectedRoute allowedRole="STUDENT">
              <Profile />
            </ProtectedRoute>
          }
        />
        <Route
  path="/quiz-management"
  element={
    <ProtectedRoute allowedRole="ADMIN">
      <QuizManagement />
    </ProtectedRoute>
  }
/>

      </Routes>
    </BrowserRouter>
  );
}

export default App;