import { Navigate, Outlet } from "react-router";
import { useSelector } from "react-redux";

import { PrivateRoutes, type Roles, type UserInfo } from "../models";
import type { AppStore } from "../store/store";

interface Props {
    role: Roles;
}


const RoleGuard = ({ role }: Props) => {
    const userState: UserInfo = useSelector((store: AppStore) => store.user);

    return userState.role === role ? <Outlet /> : <Navigate to={PrivateRoutes.PRIVATE} />;
}


export default RoleGuard;