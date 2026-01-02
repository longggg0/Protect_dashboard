import React, { useEffect, useState } from 'react';
import { LaptopOutlined, NotificationOutlined, UserOutlined } from '@ant-design/icons';
import { Breadcrumb, Layout, Menu, theme, Button } from 'antd';
import { Table } from 'antd';
import { AuthProvider, useAuth } from '../context/AuthContext';
import { db } from '../firebase';
// src/pages/Dashboard.jsx (ADD THIS LINE)
import { collection, getDocs } from 'firebase/firestore';

const { Header, Content, Footer, Sider } = Layout;
const items1 = ['1', '2', '3'].map(key => ({
    key,
    label: `nav ${key}`,
}));
const items2 = [UserOutlined, LaptopOutlined, NotificationOutlined].map((icon, index) => {
    const key = String(index + 1);
    return {
        key: `sub${key}`,
        icon: React.createElement(icon),
        label: `Dasboard`,
        children: Array.from({ length: 4 }).map((_, j) => {
            const subKey = index * 4 + j + 1;
            return {
                key: subKey,
                label: `Skill${subKey}`,
            };
        }),
    };
});

const columns = [
    {
        title: 'Name',
        dataIndex: 'name',
        key: 'name',
    },
    {
        title: 'Age',
        dataIndex: 'age',
        key: 'age',
    },
    {
        title: 'gmail',
        dataIndex: 'gmail',
        key: 'gmail',
    },
    {
        title: 'Action',
        key: 'action',
        // 'text' is the raw text, 'record' is the entire data object for the current row
        render: (_, record) => ( 
            <span>
                {/* View/Edit Button */}
                <Button 
                    color="cyan" variant="solid" 
                    onClick={() => handleEdit(record)} // Function to handle the edit action
                >
                    Edit
                </Button>
                
                {/* Delete Button (can use Ant Design Popconfirm for safety) */}
                <Button 
                    color="danger" variant="solid"
                    onClick={() => handleDelete(record.key)} // Use the unique key/ID for deletion
                    style={{ marginLeft: 8 }}
                >
                    Delete
                </Button>
            </span>
        ),
    },
    {
        title:(<>
        <Button color="cyan" variant="solid" >Add New Data</Button>
        </>),
    },

];

const Dashboard = () => {
    const [dataSource, setDataSource] = useState([])
    // const db = getFirestore(app);
    useEffect(() => { 
        const fetchData = async () => {
            try {
                const querySnapshot = await getDocs(collection(db, "portforlio-data"));
                const items = querySnapshot.docs.map(doc => ({
                    key: doc.id,
                    ...doc.data()
                }));

                setDataSource(items)
                console.log('Fetched items:', items)
            }catch (error) {
            console.error("Firebase data fetching failed:", error);
        }
    }
        fetchData();
    }, []);

    const { isAuthenticated, logout } = useAuth();
    const {
        token: { colorBgContainer, borderRadiusLG },
    } = theme.useToken();
    return (
        <Layout>
            <Header style={{ display: 'flex', alignItems: 'center' }}>
                <div className="demo-logo" />
                <Menu
                    theme="dark"
                    mode="horizontal"
                    defaultSelectedKeys={['2']}
                    items={items1}
                    style={{ flex: 1, minWidth: 0 }}
                />
                <div>
                    {isAuthenticated && (
                        <Button
                            type="primary"
                            danger
                            onClick={logout}
                            style={{ marginLeft: '16px' }}
                        >
                            Logout
                        </Button>
                    )}
                </div>
            </Header>
            <div style={{ padding: '0 48px' }}>
                <Breadcrumb
                    style={{ margin: '16px 0', float:'' }}
                    items={[{ title: 'Home' }, { title: 'List' }, { title: 'App' }]}
                />
                <Layout
                    style={{ padding: '24px 0', background: colorBgContainer, borderRadius: borderRadiusLG }}
                >
                    <Sider style={{ background: colorBgContainer }} width={200}>
                        <Menu
                            mode="inline"
                            defaultSelectedKeys={['1']}
                            defaultOpenKeys={['sub1']}
                            style={{ height: '100%' }}
                            items={items2}
                        />
                    </Sider> 
                    <Content style={{ padding: '0 24px',  minHeight: 280 }}><Table dataSource={dataSource} columns={columns} />
                     </Content>
                </Layout>
            </div>



            <Footer style={{ textAlign: 'center' }}>
                Ant Design ©{new Date().getFullYear()} Created by Ant UED
            </Footer>
        </Layout>
    );
};
export default Dashboard;