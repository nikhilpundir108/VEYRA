import { useDispatch } from "react-redux";
import { setError, setLoading, setUser } from "../state/auth.slice";
import { register } from "../service/auth.api";

export const useAuth = () => {
    const dispatch = useDispatch();

    async function handleRegister({ email, password, fullName, contact, isSeller = false }) {
        dispatch(setLoading(true));
        dispatch(setError(null));
        try {
            const data = await register({ email, password, fullName, contact, isSeller });
            dispatch(setUser(data.user ?? data));
            return data;
        } catch (err) {
            const message =
                err?.response?.data?.message ||
                err?.response?.data?.errors?.[0]?.msg ||
                err?.message ||
                "Registration failed. Please try again.";
            dispatch(setError(message));
            throw new Error(message, { cause: err });
        } finally {
            dispatch(setLoading(false));
        }
    }

    return { handleRegister };
};
