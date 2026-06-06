import React, { Suspense } from 'react';
import { Route, Routes, useLocation } from "react-router-dom";
import "./App.css";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { UserRoute, VendorRoute, AdminRoute } from "./components/ProtectedRoute";
import Loader from "./loader/Loader";

// Lazy Loaded Components
const Home = React.lazy(() => import("./components/Home").then(m => ({ default: m.Home })));
const Footer = React.lazy(() => import("./components/Footer").then(m => ({ default: m.Footer })));
const Header = React.lazy(() => import("./components/Header").then(m => ({ default: m.Header })));
const Login = React.lazy(() => import("./components/User/Login").then(m => ({ default: m.Login })));
const Register = React.lazy(() => import("./components/User/Register").then(m => ({ default: m.Register })));
const VLogin = React.lazy(() => import("./components/Vendor/VLogin").then(m => ({ default: m.VLogin })));
const VRegister = React.lazy(() => import("./components/Vendor/VRegister").then(m => ({ default: m.VRegister })));
const Editprofile = React.lazy(() => import("./components/User/Account/Editprofile").then(m => ({ default: m.Editprofile })));
const Changepassword = React.lazy(() => import("./components/User/Account/Changepassword").then(m => ({ default: m.Changepassword })));
const RideInquiry = React.lazy(() => import("./components/User/Ride_Inquiry").then(m => ({ default: m.Ride_Inquiry })));
const CabSearch = React.lazy(() => import("./components/Cab_search").then(m => ({ default: m.Cab_search })));
const UserChat = React.lazy(() => import("./components/User/User_chat").then(m => ({ default: m.User_chat })));
const UChat = React.lazy(() => import("./components/User/U_chat").then(m => ({ default: m.U_chat })));
const Chat = React.lazy(() => import("./components/User/Chat").then(m => ({ default: m.Chat })));
const About = React.lazy(() => import("./components/About").then(m => ({ default: m.About })));
const Contact = React.lazy(() => import("./components/Contact").then(m => ({ default: m.Contact })));
const RideDetails = React.lazy(() => import("./components/Ride_Details").then(m => ({ default: m.Ride_Details })));
const PageNotFound = React.lazy(() => import("./components/Page_not_found").then(m => ({ default: m.Page_not_found })));
const Myvehicel = React.lazy(() => import("./components/Vendor/Myvehicel").then(m => ({ default: m.Myvehicel })));
const AddRide = React.lazy(() => import("./components/Vendor/AddRide").then(m => ({ default: m.AddRide })));
const VenderRideInquiry = React.lazy(() => import("./components/Vendor/Vender_Ride_inquiry").then(m => ({ default: m.Vender_Ride_inquiry })));
const RideBooking = React.lazy(() => import("./components/Vendor/RideBooking").then(m => ({ default: m.RideBooking })));

// Admin Lazy Loaded Components
const AdminLogin = React.lazy(() => import("./Admin/Admin_login").then(m => ({ default: m.Admin_login })));
const Dashbord = React.lazy(() => import("./Admin/Dashbord").then(m => ({ default: m.Dashbord })));
const UserList = React.lazy(() => import("./Admin/UserList").then(m => ({ default: m.UserList })));
const VendorList = React.lazy(() => import("./Admin/VendorList").then(m => ({ default: m.VendorList })));
const Verification = React.lazy(() => import("./Admin/Verification").then(m => ({ default: m.Verification })));
const Profile = React.lazy(() => import("./Admin/Profile").then(m => ({ default: m.Profile })));
const Details = React.lazy(() => import("./Admin/Details").then(m => ({ default: m.Details })));
const ContactDetails = React.lazy(() => import("./Admin/ContactDetails").then(m => ({ default: m.ContactDetails })));
const Dash = React.lazy(() => import("./Admin/Dash").then(m => ({ default: m.Dash })));
const Vehicle = React.lazy(() => import("./Admin/Vehicle").then(m => ({ default: m.Vehicle })));
const VehicleInfo = React.lazy(() => import("./Admin/VehicleInfo").then(m => ({ default: m.VehicleInfo })));

function App() {
  const id = sessionStorage.getItem("session_id");
  const location = useLocation();

  return (
    <>
      <ToastContainer
        autoClose={1000}
        hideProgressBar={true}
        position="top-center"
      />
      <>
        {location.pathname.startsWith("/admin") ? null : <Header />}
        <Suspense fallback={<Loader />}>
          <Routes>
            {/* Main App Routes */}
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/register" element={<Register />} />
            <Route path="/v_login" element={<VLogin />} />
            <Route path="/v_register" element={<VRegister />} />
            <Route path="/editprofile" element={<UserRoute><Editprofile /></UserRoute>} />
            <Route path="/changepassword" element={<UserRoute><Changepassword /></UserRoute>} />
            <Route path="/ride_inquiry" element={<UserRoute><RideInquiry /></UserRoute>} />
            <Route path="/cab_search/:from/:to" element={<CabSearch />} />
            <Route path="/ride_details" element={<RideDetails />} />
            <Route path="/my_vehicel" element={<VendorRoute><Myvehicel /></VendorRoute>} />
            <Route path="/add_ride" element={<VendorRoute><AddRide /></VendorRoute>} />
            <Route path="/v_ride_inquiry" element={<VendorRoute><VenderRideInquiry /></VendorRoute>} />
            <Route path="/ride_book" element={<VendorRoute><RideBooking /></VendorRoute>} />
            <Route path="/user_chat/" element={<UserRoute><UserChat /></UserRoute>}>
              <Route path="" element={<Chat />} />
              <Route path="u_chat" element={<UChat />} />
            </Route>
            {/* Vendor Chat Route */}
            <Route path="/v_chat/" element={<VendorRoute><UserChat /></VendorRoute>}>
              <Route path="" element={<Chat />} />
              <Route path="u_chat" element={<UChat />} />
            </Route>

            {/* Admin Routes */}
            <Route path="/admin/" element={<AdminRoute><Dashbord /></AdminRoute>}>
              <Route path="" element={<Dash />} />
              <Route path="userlist" element={<UserList />} />
              <Route path="vendorlist" element={<VendorList />} />
              <Route path="verification" element={<Verification />} />
              <Route path="profile" element={<Profile />} />
              <Route path="details" element={<Details />} />
              <Route path="vehicle" element={<Vehicle />} />
              <Route path="vehicle_info" element={<VehicleInfo />} />
              <Route path="contact" element={<ContactDetails />} />
            </Route>
            <Route path="/admin/login" element={<AdminLogin />} />
            
            <Route path="*" element={<PageNotFound />} />
          </Routes>
        </Suspense>
        {location.pathname.startsWith("/admin") ? null : <Footer />}
      </>
    </>
  );
}

export default App;
