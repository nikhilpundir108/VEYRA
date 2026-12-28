import axios from 'axios';

const authApiInstance = axios.create({
    baseURL: 'http://localhost:3000/api/auth',
    withCredentials: true,
    // headers: {
    //     'Content-Type': 'application/json',
    // },
});

export const register = async ({ email, password, fullname, contact, isSeller }) => {
    const response = await authApiInstance.post('/register', { email, password, fullname, contact, isSeller });
    return response.data;
}