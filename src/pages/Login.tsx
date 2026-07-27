import type { CredentialResponse } from '@react-oauth/google';
import { GoogleLogin } from '@react-oauth/google';
import api from '../api/api';
import type { AuthResponseDto } from '../interfaces/auth';
import SpotifyLogo from '../assets/Spotify_logo.svg';
import { useNavigate } from 'react-router-dom';

export const Login = () => {

    const navigate = useNavigate();

    const handleGoogleSuccess = async (credentialResponse: CredentialResponse) => {
    
    if (!credentialResponse.credential) {
        console.error('No se recibió el token de Google');
        return;
        }

    console.log('ID Token (JWT) de Google recibido correctamente.');

    try {
      //Enviamos el ID Token al back
        const response = await api.post<AuthResponseDto>('/auth/google', {
        idToken: credentialResponse.credential, 
        });

      // 3. Desestructuramos el JWT propio devuelto por .NET y los datos del usuario
        const { token, usuario } = response.data;

      // 4. Guardamos el token propio en el localStorage
        localStorage.setItem('token', token);
        localStorage.setItem('usuario', JSON.stringify(usuario));

        console.log('¡Sesión iniciada con éxito!', usuario);
        navigate('/', {replace: true });

      // TODO: Redirigir al usuario con React Router
    } catch (error) {
        console.error('Error al autenticar con el backend:', error);
        alert('Hubo un error al iniciar sesión con el servidor.');
    }
    };

    const handleGoogleError = () => {
        console.error('Error en el flujo de Google OAuth');
    alert('No se pudo iniciar sesión con Google.');
    };

    return (
    <div
        style={{
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        height: '100vh',
        backgroundColor: '#121212',
        color: '#fff',
        fontFamily: 'sans-serif',
        }}
    >
      {/* Icono verde grande de Spotify */}
    <img
        src={SpotifyLogo}
        alt="Spotify-Logo"
        style={{ width: '180px', marginBottom: '3px' }}
    />
    <h1 style={{ color: '#fff', marginBottom: '20px' }}>Spotify Clone</h1>
    <p style={{ marginBottom: '30px', color: '#b3b3b3' }}>
        Inicia sesión para empezar a escuchar
    </p>

      {/* Botón Oficial de Google con Redirección y Estética Azul Pill */}
        <div
        style={{
        borderRadius: '20px', 
        overflow: 'hidden',    
        display: 'inline-block',
        width: '300px',
        height: '40px',       
    }}
        >
        <GoogleLogin
        onSuccess={handleGoogleSuccess}
        onError={handleGoogleError}
        theme="filled_blue"
        shape="pill"
        size="large"
        width="300" 
            />
        </div>
    </div>
    );
}