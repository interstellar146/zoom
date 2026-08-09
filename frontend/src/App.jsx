import './App.css'
import Authentication from './pages/authentication';
import LandingPage from './pages/landing';
import {Routes, Route, BrowserRouter as Router} from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import VideoMeetComponent from './pages/VideoMeet';
import HomeComponent from './pages/home';
import History from './pages/history';

function App() {

  return (
    <>
      <Router>
        <AuthProvider>
          <Routes>
            <Route path='/home' element = {<HomeComponent/>} />
            <Route path='/' element = {<LandingPage/>}/>
            <Route path='/auth' element = {<Authentication/>}/>
            <Route path='/:url' element={<VideoMeetComponent/>}/>
            <Route path='/history' element={<History/>}/>
          </Routes>
        </AuthProvider>
      </Router>
    </>
  )
}

export default App
