import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { Layout } from 'antd';
import { Provider } from 'react-redux';
import { store } from './redux/store';
import Navigation from './components/Navigation';
import Catalog from './pages/Catalog';
import AdminPanel from './pages/AdminPanel';
import Cart from './components/Cart';
import './App.css';

function AppContent() {
  const location = useLocation();

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Navigation />
      <Layout.Content style={{ padding: '20px' }}>
        <Routes>
          <Route path="/" element={<Catalog />} />
          <Route path="/admin" element={<AdminPanel />} />
        </Routes>
      </Layout.Content>
      {location.pathname !== '/admin' && <Cart />}
    </Layout>
  );
}

function App() {
  return (
    <Provider store={store}>
      <Router>
        <AppContent />
      </Router>
    </Provider>
  );
}

export default App;
