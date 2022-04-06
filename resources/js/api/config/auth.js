class AuthService {
    constructor() {
    }
    getToken(){
        return localStorage.getItem('token');
    }
}

export const Auth = new AuthService();
