// src/App.jsx

import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { Layout, Menu, Button } from 'antd';

// Corrected Imports:
import Dashboard from './pages/dashboard'; // Trailing slash removed
import Login from './pages/login';         // Changed 'login' to 'Login' (case sensitive)
import PrivateRoute from './pages/PrivateRoute'; // Path confirmed correct
import { AuthProvider, useAuth } from './context/AuthContext'; // Path confirmed correct


// ... rest of your AppHeader and AppRoutes components ...


const { Header, Content } = Layout;

// Separate navigation component to access AuthContext
const AppHeader = () => {
  const { isAuthenticated, logout } = useAuth();
  
  // Use a simplified Ant Design Header for demonstration
  const items = [
    { key: 'home', label: <Link to="/">Home</Link> },
    { key: 'dashboard', label: <Link to="/dashboard">Dashboard</Link> },
    !isAuthenticated && { key: 'login', label: <Link to="/login">Login</Link> },
  ].filter(Boolean);

  return (
    <Header style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
      <div style={{ color: 'white', fontSize: '18px' }}>My App</div>
      <Menu
        theme="dark"
        mode="horizontal"
        // items={items}
        style={{ flex: 1, minWidth: 0, justifyContent: 'flex-end' }}
      />
      {/* {isAuthenticated && (
        <Button 
            type="primary" 
            danger 
            onClick={logout} 
            style={{ marginLeft: '16px' }}
        >
            Logout
        </Button> */}
      {/* )} */}
    </Header>
  );
};

// Component that holds the routes and uses the context
const AppRoutes = () => {
  return (
    <BrowserRouter>
      <AppHeader />
      <Content style={{ padding: '0 50px' }}>
        <Routes>
          {/* Public Route */}
          <Route path="/" element={<Login/>} />
          <Route path="/login" element={<Login />} />

          {/* PROTECTED ROUTE: Uses PrivateRoute as the wrapper/layout */}
          <Route element={<PrivateRoute />}>
            <Route path="/dashboard" element={<Dashboard />} />
            {/* Add more protected routes here, e.g., <Route path="/profile" element={<Profile />} /> */}
          </Route>

          {/* Catch-all for 404 */}
          <Route path="*" element={<div>404 Page Not Found</div>} />
        </Routes>
      </Content>
    </BrowserRouter>
  );
};

const App = () => (
  // The AuthProvider wraps the entire application
  <AuthProvider>
    <AppRoutes />
  </AuthProvider>
);

export default App;