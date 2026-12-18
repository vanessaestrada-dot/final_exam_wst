import {createBrowserRouter} from "react-router-dom"
import App from "../App"
import Home from "../Pages/Home/home"
import About from "../Pages/About/about"
import Contact from "../Pages/Contact/contact"


const router = createBrowserRouter([
    {
        path: '/' ,
        element: <App/>,
        children: [
            { index: true, element: <Home/> },
            { path: 'about', element: <About/>},
            { path: 'contact', element: <Contact/>}
        ]
    }
])

export default router 
