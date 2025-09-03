import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
// import Header from './Header.jsx'
// import{BrowserRouter,Routes,Route,Link} from 'react-router-dom'

createRoot(document.getElementById('root')).render(
    // <BrowserRouter>
    // <Routes>
    //     <Route>
    //       <Route path='/home' element={<App/>}/>
    //     </Route>
    // </Routes>
    // </BrowserRouter>
    <App/>

)
