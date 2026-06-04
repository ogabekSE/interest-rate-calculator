import React, { useState } from "react";
import Navbar from "./components/Navbar";
import SignUp from "./components/Sign_Up";
import Login from "./components/Login";
import FindDoctorSearch from "./components/FindDoctorSearch";
import AppointmentForm from "./components/AppointmentForm";
import AppointmentFormIC from "./components/AppointmentFormIC";
import GiveReviews from "./components/GiveReviews";
import ProfileCard from "./components/ProfileCard";
import DoctorCard from "./components/DoctorCard";
import Notification from "./components/Notification";

export default function App() {
  const [notif, setNotif] = useState(null);

  return (
    <div>
      <Navbar />
      <Notification message={notif} onClose={() => setNotif(null)} />
      <main style={{ padding: 20 }}>
        <h1>StayHealthy</h1>
        <p>Connect with doctors anytime, anywhere.</p>
        <div
          style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}
        >
          <div>
            <SignUp onNotify={setNotif} />
            <Login onNotify={setNotif} />
            <FindDoctorSearch />
            <AppointmentForm />
          </div>
          <div>
            <AppointmentFormIC />
            <GiveReviews />
            <ProfileCard />
            <DoctorCard />
          </div>
        </div>
      </main>
    </div>
  );
}
