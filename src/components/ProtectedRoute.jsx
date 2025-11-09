import React from 'react';
import { Navigate } from 'react-router-dom';

function ProtectedRoute({ children }) {
	const currentAdmin = JSON.parse(localStorage.getItem('currentAdmin'));

	if (!currentAdmin) {
		return <Navigate to="/auth/login" replace />;
	}
	return children;
}

export default ProtectedRoute;
