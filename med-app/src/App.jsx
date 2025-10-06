import {React} from 'react';
import { BrowserRouter, Navigate, Route, Routes  } from 'react-router-dom';
import { Home } from './pages/Home';
import { About } from './pages/About';
import { Contact } from './pages/Contact';



function App() {
  
  return (
    <BrowserRouter>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/about' element={<About />} />
          <Route path='/contact' element={<Contact />} />
          

          {/* Default path */}
          <Route path='*' element={<Navigate to='/' />} />
        </Routes>
      </BrowserRouter>

  )
}

export default App
