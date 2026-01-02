import React from 'react';
import { Button, Checkbox, Form, Input, message } from 'antd';
import { useAuth } from '../context/AuthContext'; // Assuming context is one level up
import { Navigate,useNavigate } from 'react-router-dom'; // Use useNavigate hook


const Login = () => {
    const { login, isAuthenticated } = useAuth();
    const navigate = useNavigate();

    // If the user is already authenticated, redirect them away from the login page
    if (isAuthenticated) {
        return <Navigate to="/dashboard" replace />;
    }

    const onFinish = (values) => {
        const success = login(values.username, values.password); // Call the context login function

        if (success) {
            message.success('Login Successful!');
            // Redirect to the dashboard after successful login
            navigate('/dashboard', { replace: true });
        } else {
            message.error('Invalid Username or Password.');
        }
    };

    const onFinishFailed = (errorInfo) => {
        console.log('Failed:', errorInfo);
        message.warning('Please fill out all required fields.');
    };

    return (
        <div
            style={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                minHeight: '100vh',
                backgroundColor: '#f1f1f1ff',
            }}
        >
            <div
                style={{
                    padding: '40px',
                    backgroundColor: 'white',
                    borderRadius: '8px',
                    boxShadow: '0 4px 12px rgba(167, 167, 167, 0.15)',
                    width: '100%',
                    maxWidth: '400px',
                }}
            >
                <h2 style={{ textAlign: 'center', marginBottom: '24px' }}>Login</h2>
                <Form
                    name="basic"
                    labelCol={{ span: 8 }}
                    wrapperCol={{ span: 16 }}
                    initialValues={{ remember: true }}
                    onFinish={onFinish} // Use the connected onFinish
                    onFinishFailed={onFinishFailed}
                    autoComplete="off"
                >
                    <Form.Item
                        label="Username"
                        name="username"
                        rules={[{ required: true, message: 'Please input your username!' }]}
                    >
                        <Input />
                    </Form.Item>

                    <Form.Item
                        label="Password"
                        name="password"
                        rules={[{ required: true, message: 'Please input your password!' }]}
                    >
                        <Input.Password />
                    </Form.Item>

                    <Form.Item name="remember" valuePropName="checked" wrapperCol={{ offset: 8, span: 16 }}>
                        <Checkbox>Remember me</Checkbox>
                    </Form.Item>

                    <Form.Item wrapperCol={{ offset: 8, span: 16 }}>
                        <Button type="primary" htmlType="submit" style={{ width: '100%' }}>
                            Log in
                        </Button>
                    </Form.Item>
                </Form>
            </div>
        </div>
    );
};

export default Login;