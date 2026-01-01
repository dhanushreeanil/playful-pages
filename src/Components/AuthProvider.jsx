import { useReducer, useEffect } from "react"
import UserContext from "../Context/UserContext"
import { useNavigate } from "react-router-dom"
import axios from "../Config/axios"
import { fetchStories } from "../Slices/storySlice"
import { useDispatch } from "react-redux"

const userReducer = (state, action) =>{
    switch(action.type){
        case "LOGIN" : {
            return { ...state, isLoggedIn: true, user: action.payload, serverErrors: "" }
        }
        case "LOGOUT" : {
            return { ...state, isLoggedIn: false, user: null }
        }
        case "SERVER_ERRORS" : {
            return { ...state, serverErrors: action.payload }
        }
        default : {
            return { ...state }
        }
    }
}

export default function AuthProvider(props){
    const navigate = useNavigate()
    const reduxDispatch = useDispatch()
    const initialState = {
        user: null,
        serverErrors: [],
        isLoggedIn: false
    }
    const [state, dispatch] = useReducer(userReducer,initialState )
    useEffect(()=>{
        if(localStorage.getItem("token")){
            const fetchUser = async () =>{
                try{
                    const userResponse = await axios.get("/users/account", { headers: { Authorization: localStorage.getItem("token") } })
                    console.log("user response", userResponse.data)
                    dispatch({ type: "LOGIN", payload: userResponse.data })
                }
                catch(err){
                    console.log("error in fecthing account", err.message)
                    localStorage.removeItem("token");
                    dispatch({ type: "LOGOUT" });
                    navigate("/login");
                }
            }
            fetchUser()
        }
    }, [])
    const handleRegister = async (formData, resetForm) =>{
        try{
            const response = await axios.post("/users/register", formData)
            console.log("response-register", response.data)
            alert("successfully registered")
            resetForm()
            dispatch({ type: "SERVER_ERRORS", payload: [] })
            navigate("/login")
        }
        catch(err){
            console.log("handle-register", err.response.data.error)
            dispatch({ type: "SERVER_ERRORS", payload: err.response.data.error })
        }
    }
    const handleLogin = async (formData, resetForm ) =>{
        try{
            const response = await axios.post("/users/login", formData)
            console.log("response login",response.data)
            localStorage.setItem("token", response.data.token)
            const userResponse = await axios.get("/users/account", { headers: {Authorization: localStorage.getItem("token")} })
            console.log("userResponse", userResponse.data)
            dispatch({ type: "LOGIN", payload: userResponse.data })
            dispatch({ type: "SERVER_ERRORS", payload: [] })
            resetForm()
            reduxDispatch(fetchStories())
            navigate("/stories")
        }
        catch(err){
            console.log("handle login", err.response.data.error)
            dispatch({ type: "SERVER_ERRORS", payload: err.response.data.error })
        }

    }
    const handleLogout = () =>{
        localStorage.removeItem("token")
        dispatch({ type: "LOGOUT" })
    }
    return <UserContext.Provider value={{ ...state, handleRegister, handleLogin, handleLogout }}>
        {props.children}
    </UserContext.Provider>
}