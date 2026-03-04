import { checkRole, getRole } from "@/utils/roles";
import { redirect } from "next/navigation";
import React from "react";

const DoctorDashboard = async () => {
  const isDoctor = await checkRole("doctor"); // lowercase or match your metadata
  const role = await getRole(); // used for fallback redirect

  if (!isDoctor) {
    // if the user isn’t a doctor, send them to whatever route matches their
    // actual role (admin, patient, …)
    return redirect(`/${role ?? ""}`);
  }

  return <div>Doctor Dashboard</div>;
};

export default DoctorDashboard;
