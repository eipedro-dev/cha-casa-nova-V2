
import { Routes, Route } from 'react-router-dom'
import {Home} from './pages/public/Home.tsx'
import { Presentes } from './pages/public/Presentes.tsx'

export const App = () => {
    return (
        <Routes>
            <Route path="/" element={<Home/>} />
            <Route path="/Presentes" element={<Presentes/>} />
            <Route path="/admin" element={<h1>Painel administrativo</h1>} />
        </Routes>
    )
}
