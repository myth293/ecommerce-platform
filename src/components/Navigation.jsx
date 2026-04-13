import { Layout, Button, Badge } from 'antd';
import { ShoppingCartOutlined, MenuOutlined, CloseOutlined } from '@ant-design/icons';
import { useNavigate, useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { useState } from 'react';
import './Navigation.css';

const Navigation = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const cartItems = useSelector(state => state.cart.items);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <Layout.Header className="navbar">
      <div className="navbar-container">
        <div className="navbar-logo" onClick={() => navigate('/')}>
          📦 Store
        </div>

        <div className="navbar-menu">
          <Button
            type={location.pathname === '/' ? 'primary' : 'default'}
            onClick={() => {
              navigate('/');
              setMobileMenuOpen(false);
            }}
          >
            Catalog
          </Button>
          <Button
            type={location.pathname === '/admin' ? 'primary' : 'default'}
            onClick={() => {
              navigate('/admin');
              setMobileMenuOpen(false);
            }}
          >
            Admin
          </Button>
        </div>

        {location.pathname !== '/admin' && (
          <Badge count={cartCount} color="#fa541c">
            <Button
              type="primary"
              shape="circle"
              icon={<ShoppingCartOutlined />}
              size="large"
            />
          </Badge>
        )}

        <Button
          className="mobile-menu-btn"
          type="text"
          icon={mobileMenuOpen ? <CloseOutlined /> : <MenuOutlined />}
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        />
      </div>

      {mobileMenuOpen && (
        <div className="mobile-menu">
          <Button
            block
            type={location.pathname === '/' ? 'primary' : 'default'}
            onClick={() => {
              navigate('/');
              setMobileMenuOpen(false);
            }}
          >
            Catalog
          </Button>
          <Button
            block
            type={location.pathname === '/admin' ? 'primary' : 'default'}
            onClick={() => {
              navigate('/admin');
              setMobileMenuOpen(false);
            }}
          >
            Admin Panel
          </Button>
        </div>
      )}
    </Layout.Header>
  );
};

export default Navigation;
