import { useNavigate } from "react-router";
import { useDispatch } from "react-redux";
import { useEffect } from "react";

import { PrivateRoutes, PublicRoutes, Roles } from "../../models";
import { createUser, resetUser } from "../../store/states/user";
import type { AppDispatch } from "../../store/store";
import { getMorty } from "../../services";

const Login = () => {

    const dispatch: AppDispatch = useDispatch();
    const navigate = useNavigate();


    useEffect(() => {
        dispatch(resetUser());
        navigate(`/${PublicRoutes.LOGIN}`, { replace: true });
    },[]);

    const login = async () => {
        const result = await getMorty();
        // Call our method in the user reducer for creating a user
        dispatch(createUser({...result, role: Roles.ADMIN }));
        navigate(`/${PrivateRoutes.PRIVATE}`, { replace: true });
    }

    return (
        <div>
            <h2>Hello, this is the Login page</h2>
            <button onClick={login} >LOGIN</button>
        </div>
    )
}

export default Login;