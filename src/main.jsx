import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App'



import 'bootstrap/dist/css/bootstrap.min.css';
import Tests from './test/tests';
// import CollegeComponent from './ContextAPI/CollegeComponent';
import Apps from './ContextAPI/Apps';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <div>
      <BrowserRouter>
    {/* <h1 className='heading'>Main Heading</h1> */}
    {/* <App /> */}
    
    {/* <Tests/> */}
   <Apps/>
   </BrowserRouter>
    </div>
  </StrictMode>,
)
