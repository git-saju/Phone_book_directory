import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import ServicesPage from './pages/ServicesPage';

// User Dashboard imports
import DashboardLayout from './components/DashboardLayout';
import DashboardPage from './pages/user/DashboardPage';
import ProfilePage from './pages/user/ProfilePage';
import AddContactPage from './pages/user/AddContactPage';
import ContactsPage from './pages/user/ContactsPage';
import EditContactPage from './pages/user/EditContactPage';

function App() {
    return (
        <Router>
            <Routes>
                <Route path="/" element={<Layout />}>
                    <Route index element={<HomePage />} />
                    <Route path="home" element={<HomePage />} />
                    <Route path="about" element={<AboutPage />} />
                    <Route path="contact" element={<ContactPage />} />
                    <Route path="services" element={<ServicesPage />} />
                    <Route path="login" element={<LoginPage />} />
                    <Route path="register" element={<RegisterPage />} />
                </Route>

                {/* User Dashboard Routes */}
                <Route path="/user" element={<DashboardLayout />}>
                    <Route index element={<DashboardPage />} />
                    <Route path="dashboard" element={<DashboardPage />} />
                    <Route path="profile" element={<ProfilePage />} />
                    <Route path="contacts/add" element={<AddContactPage />} />
                    <Route path="contacts/edit/:id" element={<EditContactPage />} />
                    <Route path="contacts" element={<ContactsPage />} />
                </Route>
            </Routes>
        </Router>
    );
}

export default App;
