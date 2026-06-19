import { Routes, Route } from 'react-router-dom'
import {
  Home,
  Login,
  Register,
  Subjects,
  SubjectDetail,
  Progress,
  Community,
  Achievements
} from './pages'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/subjects" element={<Subjects />} />
      <Route path="/subjects/:subjectId" element={<SubjectDetail />} />
      <Route path="/progress" element={<Progress />} />
      <Route path="/community" element={<Community />} />
      <Route path="/achievements" element={<Achievements />} />
    </Routes>
  )
}
