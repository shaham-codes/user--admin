import { Navigate } from "react-router-dom";


function ProctectedRoute ({children}){

    const isLoggedIn =localStorage.getItem("isLoggedIn")
    if(!isLoggedIn){
        return <Navigate to ="/signin" replace />
    }
    return children;
    
}

export default ProctectedRoute