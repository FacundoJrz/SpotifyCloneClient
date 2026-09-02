import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import './App.css'
import './pages/Login'
import {Login} from './pages/Login';
import {HomePage} from './pages/HomePage';
import { ProtectedRoute } from './components/ProtectedRoute';
import { MainLayout } from './components/MainLayout';
import { SearchPage } from './pages/SearchPage';
import { PlaylistPage } from './pages/PlaylistPage';
import { PlayerProvider } from './context/PlayerContext';
import { SpotifyCallback } from './pages/spotifyCallback';
function App() {
  return (
    <BrowserRouter>
      <PlayerProvider>    
      <Routes>
        {/*Rutas Publicas*/}
        <Route path='/login' element={<Login />}/>   

        {/*Rutas protegidas (una vez validado el token)*/}
        <Route element={<ProtectedRoute />}>
          <Route element={<MainLayout/>}>
          <Route path='/' element={<HomePage/>}/>
          <Route path='/search' element={<SearchPage />} />
          <Route path='/playlist' element={<PlaylistPage />} />
          <Route path='/playlist/:id' element={<PlaylistPage />} />
          <Route path='/spotify-callback' element={<SpotifyCallback />} />
          </Route>
        </Route> 
          {/*Redirecciona al home si modifican la ruta */}
          <Route path="*" element={<Navigate to="/" replace />} />        
        </Routes>
        </PlayerProvider>
    </BrowserRouter>
  );
}

export default App
