import { Navigate, Outlet } from "react-router";
import { useSelector } from "react-redux";

import { PrivateRoutes, PublicRoutes, type UserInfo } from "../models";
import type { AppStore } from "../store/store";

interface Props {
    privateRouteValidation: boolean;
}

const PrivateValidationFragment = <Outlet />;
const PublicValidationFragment = <Navigate to={PrivateRoutes.PRIVATE} />;

export const AuthGuard = ({ privateRouteValidation }: Props) => {
    const userState: UserInfo = useSelector((store: AppStore) => store.user);

    return userState.name ? (
        privateRouteValidation ? (
            PrivateValidationFragment
        ) : (
            PublicValidationFragment
        )
    ) : (<Navigate to={PublicRoutes.LOGIN} />)
}


export default AuthGuard;