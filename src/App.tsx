import { BrowserRouter, Navigate, Route } from 'react-router';
import { Provider } from 'react-redux';
import { Suspense, lazy } from 'react';
import './App.css';

import RoutesWithNotFound from './utilities/routes-with-not-found.utility';
import { PrivateRoutes, PublicRoutes, Roles } from './models';
import Dashboard from './pages/Private/Dashboard/Dashboard';
import Logout from './components/Logout/Logout';
import RoleGuard from './guards/role.guard';
import { AuthGuard } from './guards';
import store from './store/store';

const Login = lazy(() => import('./pages/Login/Login'));
const Private = lazy(() => import('./pages/Private/Private'));

function App() {

  return (
    <div className='App'>
      <Suspense fallback={<div>Loading...</div>}>
        <Provider store={store}>
          <BrowserRouter>
            <RoutesWithNotFound>
              <Route path="/" element={<Navigate to={PrivateRoutes.PRIVATE} />} />
              <Route path={PublicRoutes.LOGIN} element={<Login />} />
              <Route element={<AuthGuard privateRouteValidation={true} />}>
                <Route path={`${PrivateRoutes.PRIVATE}/*`} element={<Private />} />
              </Route>
              <Route element={ <RoleGuard role={Roles.ADMIN} />}>
                <Route path={PrivateRoutes.DASHBOARD} element={<Dashboard />} />
              </Route>
            </RoutesWithNotFound>
            <Logout />
          </BrowserRouter>
        </Provider>
      </Suspense>
    </div>
  )
}

export default App
