import { Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import { useEffect } from "react";
import LoadingSpinner from "./components/LoadingSpinner";
import HomePage from "./page/HomePage";
import SignUpPage from "./page/SignUpPage";
import LoginPage from "./page/LoginPage";
import AdminPage from "./page/AdminPage";
import CategoryPage from "./page/CategoryPage";

import { useUserStore } from "./stores/useUserStore";
import CartItem from "./components/CartItem";
import CartPage from "./page/CartPage";

function App() {
  const { user, checkAuth, checkingAuth } = useUserStore();
  console.log("user",user)
  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

useEffect(() => {
		if (!user) return;
    const getCartItems = () => {};
		getCartItems();
	}, [user]);

	if (checkingAuth) return <LoadingSpinner />;

  return (
    <div className='min-h-screen bg-gray-900 text-white relative overflow-hidden'>
      {/* Background gradient */}
      {/* <div className='absolute inset-0 overflow-hidden'>
        <div className='absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(ellipse_at_top, rgba(16,185,129,0.3)_0%, rgba(10,80,60,0.2)_45%, rgba(0,0,0,0.1)_100%)] pointer-events-none' />
      </div> */}

      <Navbar />
      <Routes>
        <Route path='/' element={<HomePage />} />
        <Route path='/cart' element={<CartPage />} />
        <Route path='/signup' element={!user ? <SignUpPage /> : <Navigate to='/' />} />
        <Route path='/login' element={!user ? <LoginPage /> : <Navigate to='/' />} />
        <Route path='/secret-dashboard' element={user?.role === "admin" ? <AdminPage /> : <Navigate to='/' />} />
        <Route path='/category/:category' element={<CategoryPage />} />
      </Routes>
    </div>
  );
}

export default App;
