import React, { createContext, useContext, useState, useEffect } from "react";
import { Doctor, Hospital, hospitals, doctors as initialDoctors } from "@/data/mockData";

export interface Patient {
  id: string;
  name: string;
  email: string;
  phone: string;
}

export interface Appointment {
  id: string;
  patientId: string;
  doctorId: number;
  hospitalId: number;
  date: string;
  slot: string;
  status: "Booked" | "Completed" | "Cancelled";
}

export interface Notification {
  id: string;
  patientId: string;
  message: string;
  date: string;
  read: boolean;
}

interface AppState {
  patient: Patient | null;
  hospitalUser: Hospital | null;
  doctors: Doctor[];
  appointments: Appointment[];
  notifications: Notification[];
  loginPatient: (patient: Patient) => void;
  loginHospital: (hospital: Hospital) => void;
  logout: () => void;
  bookAppointment: (apt: Omit<Appointment, "id" | "status">) => void;
  cancelAppointment: (aptId: string, cancelledBy: "Patient" | "Hospital") => void;
  completeAppointment: (aptId: string) => void;
  addDoctor: (doc: Omit<Doctor, "doc_id">) => void;
  editDoctor: (doc: Doctor) => void;
  deleteDoctor: (docId: number) => void;
  addNotification: (notif: Omit<Notification, "id" | "date" | "read">) => void;
  markNotificationRead: (notifId: string) => void;
}

const AppContext = createContext<AppState | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [patient, setPatient] = useState<Patient | null>(() => {
    try {
      const saved = localStorage.getItem("patient");
      return saved && saved !== "undefined" ? JSON.parse(saved) : null;
    } catch { return null; }
  });

  const [hospitalUser, setHospitalUser] = useState<Hospital | null>(() => {
    try {
      const saved = localStorage.getItem("hospitalUser");
      return saved && saved !== "undefined" ? JSON.parse(saved) : null;
    } catch { return null; }
  });

  const [doctors, setDoctors] = useState<Doctor[]>(() => {
    try {
      const saved = localStorage.getItem("doctors_v2");
      const parsed = saved && saved !== "undefined" ? JSON.parse(saved) : initialDoctors;
      return Array.isArray(parsed) ? parsed : initialDoctors;
    } catch { return initialDoctors; }
  });

  const [appointments, setAppointments] = useState<Appointment[]>(() => {
    try {
      const saved = localStorage.getItem("appointments");
      const parsed = saved && saved !== "undefined" ? JSON.parse(saved) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch { return []; }
  });

  const [notifications, setNotifications] = useState<Notification[]>(() => {
    try {
      const saved = localStorage.getItem("notifications");
      const parsed = saved && saved !== "undefined" ? JSON.parse(saved) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch { return []; }
  });

  useEffect(() => {
    localStorage.setItem("patient", JSON.stringify(patient));
  }, [patient]);

  useEffect(() => {
    localStorage.setItem("hospitalUser", JSON.stringify(hospitalUser));
  }, [hospitalUser]);

  useEffect(() => {
    localStorage.setItem("doctors_v2", JSON.stringify(doctors));
  }, [doctors]);

  useEffect(() => {
    localStorage.setItem("appointments", JSON.stringify(appointments));
  }, [appointments]);

  useEffect(() => {
    localStorage.setItem("notifications", JSON.stringify(notifications));
  }, [notifications]);

  const loginPatient = (p: Patient) => setPatient(p);
  const loginHospital = (h: Hospital) => setHospitalUser(h);
  const logout = () => {
    setPatient(null);
    setHospitalUser(null);
  };

  const addNotification = (notif: Omit<Notification, "id" | "date" | "read">) => {
    const newNotif: Notification = {
      ...notif,
      id: Math.random().toString(36).substring(7),
      date: new Date().toISOString(),
      read: false,
    };
    setNotifications((prev) => [newNotif, ...prev]);
  };

  const markNotificationRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const bookAppointment = (apt: Omit<Appointment, "id" | "status">) => {
    const newApt: Appointment = {
      ...apt,
      id: Math.random().toString(36).substring(7),
      status: "Booked",
    };
    setAppointments((prev) => [...prev, newApt]);
    addNotification({
      patientId: apt.patientId,
      message: `Appointment booked successfully for ${apt.date} at ${apt.slot}.`,
    });
  };

  // Reassignment Logic
  const reassignAppointment = (apt: Appointment) => {
    const cancelledDoctor = doctors.find((d) => d.doc_id === apt.doctorId);
    if (!cancelledDoctor) return false;

    // Find another doctor with same specialty, same hospital (or any), available for same date/slot
    // Ensure the new doctor is not already booked at that exact slot/date
    const replacement = doctors.find((d) => {
      if (d.doc_id === apt.doctorId) return false;
      if (d.specialty !== cancelledDoctor.specialty) return false;
      
      // Check if replacement has that slot in their available_slots
      if (!d.available_slots.includes(apt.slot)) return false;

      // Check if replacement is already booked
      const isBooked = appointments.some(
        (a) => a.doctorId === d.doc_id && a.date === apt.date && a.slot === apt.slot && a.status === "Booked"
      );
      
      return !isBooked;
    });

    if (replacement) {
      // Reassign
      const newApt: Appointment = {
        ...apt,
        id: Math.random().toString(36).substring(7), // new id
        doctorId: replacement.doc_id,
        hospitalId: replacement.hospital_ids[0] || apt.hospitalId,
        status: "Booked",
      };
      setAppointments((prev) => [...prev, newApt]);
      addNotification({
        patientId: apt.patientId,
        message: `Your appointment on ${apt.date} at ${apt.slot} was reassigned to ${replacement.name} due to doctor unavailability.`,
      });
      return true;
    }
    return false;
  };

  const cancelAppointment = (aptId: string, cancelledBy: "Patient" | "Hospital") => {
    setAppointments((prev) => {
      const apt = prev.find((a) => a.id === aptId);
      if (!apt) return prev;
      
      const newList = prev.map((a) => (a.id === aptId ? { ...a, status: "Cancelled" as const } : a));

      if (cancelledBy === "Hospital" && apt.status === "Booked") {
        // Trigger auto reassignment if hospital cancels
        setTimeout(() => {
          const reassigned = reassignAppointment(apt);
          if (!reassigned) {
             addNotification({
               patientId: apt.patientId,
               message: `Your appointment on ${apt.date} at ${apt.slot} was cancelled. No doctors are available today for reassignment.`,
             });
          }
        }, 0);
      } else if (cancelledBy === "Patient") {
         addNotification({
           patientId: apt.patientId,
           message: `You have cancelled your appointment on ${apt.date} at ${apt.slot}.`,
         });
      }

      return newList;
    });
  };

  const completeAppointment = (aptId: string) => {
    setAppointments((prev) =>
      prev.map((a) => (a.id === aptId ? { ...a, status: "Completed" } : a))
    );
  };

  const addDoctor = (doc: Omit<Doctor, "doc_id">) => {
    const newDoc: Doctor = {
      ...doc,
      doc_id: doctors.length > 0 ? Math.max(...doctors.map((d) => d.doc_id)) + 1 : 1,
    };
    setDoctors((prev) => [...prev, newDoc]);
  };

  const editDoctor = (doc: Doctor) => {
    setDoctors((prev) => prev.map((d) => (d.doc_id === doc.doc_id ? doc : d)));
  };

  const deleteDoctor = (docId: number) => {
    setDoctors((prev) => prev.filter((d) => d.doc_id !== docId));
  };

  return (
    <AppContext.Provider
      value={{
        patient,
        hospitalUser,
        doctors,
        appointments,
        notifications,
        loginPatient,
        loginHospital,
        logout,
        bookAppointment,
        cancelAppointment,
        completeAppointment,
        addDoctor,
        editDoctor,
        deleteDoctor,
        addNotification,
        markNotificationRead,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useAppContext must be used within an AppProvider");
  }
  return context;
};
