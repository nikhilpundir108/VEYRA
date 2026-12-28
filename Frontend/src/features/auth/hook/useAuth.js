import { setError, setLoading, setUser } from "../features/auth/state/auth.slice";
import { register } from "../features/auth/service/auth.api";

export const useAuth = () => {
    async function handleUser({ email, password, fullname, contact, isSeller = false }) {
        const data = await register({ email, password, fullname, contact, isSeller });
        dispatch(setUser(data));
    }
    return { handleUser };
};