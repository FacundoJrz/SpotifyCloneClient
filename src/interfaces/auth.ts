export interface GoogleLoginDto{

    idToken: string; 
}

export interface AuthResponseDto{

    token: string;
    usuario: UsuarioDto;
}

export interface UsuarioDto{

    id: number;
    nombre: string;
    email: string;
    googleId: string;
}