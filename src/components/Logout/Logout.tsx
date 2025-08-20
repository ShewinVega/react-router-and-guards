import { useNavigate } from "react-router";
import { useDispatch } from "react-redux";

import type { AppDispatch } from "../../store/store";
import { resetUser } from "../../store/states/user";
import { PublicRoutes } from "../../models";

const Logout = () => {
    const dispatch: AppDispatch = useDispatch();
    const navigate = useNavigate();

    const logout = () => {
        dispatch(resetUser());
        navigate(`/${PublicRoutes.LOGIN}`, { replace: true });
    }

    return <button onClick={logout} >Logout</button>
}


export default Logout;