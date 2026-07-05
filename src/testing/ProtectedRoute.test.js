import { render, screen } from "@testing-library/react";
import ProtectedRoute from "../components/ProtectedRoute";
import { AuthContext } from "../context/AuthProvider";
import {MemoryRouter, Routes, Route } from "react-router-dom";

test('testing unauthenticated user', ()=>{
    render(
        <AuthContext.Provider value={{userAuthenticated:false}}>
            <MemoryRouter  initialEntries={["/dashboard"]}>
                <Routes>
                   <Route path='/dashboard' element={<ProtectedRoute><h1>Dashboard</h1></ProtectedRoute>} />
                   <Route path='/login' element={<h1>Login Page</h1>} />
                </Routes>
            </MemoryRouter>
        </AuthContext.Provider>
    )
    expect(screen.queryByText('Login Page')).toBeInTheDocument();
    expect(screen.queryByText('Dashboard')).not.toBeInTheDocument();
})

test('testing authenticated user', ()=>{
    render(
        <AuthContext.Provider value={{userAuthenticated:true}}>
            <MemoryRouter  initialEntries={["/dashboard"]}>
                <Routes>
                   <Route path='/dashboard' element={<ProtectedRoute><h1>Dashboard</h1></ProtectedRoute>} />
                   <Route path='/login' element={<h1>Login Page</h1>} />
                </Routes>
            </MemoryRouter>
        </AuthContext.Provider>
    )
    expect(screen.queryByText('Login Page')).not.toBeInTheDocument();
    expect(screen.queryByText('Dashboard')).toBeInTheDocument();
})