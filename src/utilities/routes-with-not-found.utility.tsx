import { Route, Routes } from "react-router";
import type { JSX } from "react";

interface Props {
    children: JSX.Element | JSX.Element[];
}

const RoutesWithNotFound = ({ children }: Props) => {
  return (
    <Routes>
        {children}
        <Route path="*" element={<div>Not Found</div>} />
    </Routes>
  )
}

export default RoutesWithNotFound
