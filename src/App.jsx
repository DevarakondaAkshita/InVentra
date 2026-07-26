import { Routes, Route, Navigate } from "react-router-dom";

/* STAFF */
import LandingPage from "./staff/pages/LandingPage";
import StaffLogin from "./staff/pages/StaffLogin";
import Products from "./staff/pages/Products";
import NewBill from "./staff/pages/NewBill";
import Cart from "./staff/pages/Cart";
import QRPayment from "./staff/pages/QRPayment";
import Invoice from "./staff/pages/Invoice";
import SalesHistory from "./staff/pages/SalesHistory";
import Reports from "./staff/pages/Reports";
import Profile from "./staff/pages/Profile";

// This is your live backend-connected component:
import StaffDashboard from "./staff/pages/Dashboard";

/* ADMIN */
import Login from "./admin/Pages/Login";
import AdminLayout from "./admin/layouts/AdminLayout";
import AdminDashboard from "./admin/Pages/Dashboard";
import AdminProducts from "./admin/Pages/Products";
import Suppliers from "./admin/Pages/Suppliers";
import Purchases from "./admin/Pages/Purchases";
import InventoryHistory from "./admin/Pages/InventoryHistory";
import Staff from "./admin/Pages/Staff";
import AddSupplier from "./admin/Pages/AddSuppliers";

function App() {
  return (
    <Routes>
      {/* Landing */}
      <Route path="/" element={<LandingPage />} />

      {/* STAFF */}
      <Route path="/staff/login" element={<StaffLogin />} />
      
      
      <Route path="/dashboard" element={<StaffDashboard />} />
      <Route path="/products" element={<Products />} />
      <Route path="/new-bill" element={<NewBill />} />
      <Route path="/cart" element={<Cart />} />
      <Route path="/qr-payment" element={<QRPayment />} />
      <Route path="/invoice" element={<Invoice />} />
      <Route path="/sales-history" element={<SalesHistory />} />
      <Route path="/reports" element={<Reports />} />
      <Route path="/profile" element={<Profile />} />

      {/* ADMIN LOGIN */}
      <Route path="/admin/login" element={<Login />} />

      {/* ADMIN DASHBOARD */}
      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<Navigate to="dashboard" replace />} />
        <Route path="dashboard" element={<AdminDashboard />} />
        <Route path="products" element={<AdminProducts />} />
        <Route path="suppliers" element={<Suppliers />} />
        <Route path="suppliers/add" element={<AddSupplier />} />
        <Route path="purchases" element={<Purchases />} />
        <Route path="inventoryhistory" element={<InventoryHistory />} />
        <Route path="staff" element={<Staff />} />
      </Route>
    </Routes>
  );
}

export default App;