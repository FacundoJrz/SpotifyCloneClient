import { Navigate, Outlet } from "react-router-dom";

export const ProtectedRoute = () =>{

    const token = localStorage.getItem('token');

    if(!token){
        //enviar al login si no existe el token

        return<Navigate to="/Login" replace/>;
    }

    // Si está autenticado pinta MainLayout
    return <Outlet/>;
};