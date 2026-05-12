import { Navigate, Link } from "react-router-dom";
import { useAppContext } from "@/lib/store";
import Navbar from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { Calendar as CalendarIcon, Bell, XCircle } from "lucide-react";
import { toast } from "@/hooks/use-toast";

const PatientDashboard = () => {
  const { patient, appointments, doctors, notifications, cancelAppointment, markNotificationRead } = useAppContext();

  if (!patient) {
    return <Navigate to="/patient/login" replace />;
  }

  const myAppointments = appointments.filter(a => a.patientId === patient.id);
  const myNotifications = notifications.filter(n => n.patientId === patient.id);
  const unreadCount = myNotifications.filter(n => !n.read).length;

  const getDoctorName = (docId: number) => {
    return doctors.find(d => d.doc_id === docId)?.name || "Unknown Doctor";
  };

  const handleCancel = (id: string) => {
    cancelAppointment(id, "Patient");
    toast({ title: "Appointment Cancelled", description: "Your appointment has been cancelled successfully." });
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="pt-28 pb-16 px-4">
        <div className="container mx-auto max-w-5xl space-y-8">
          
          <header className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold font-display text-foreground">Welcome, {patient.name}</h1>
              <p className="text-muted-foreground mt-1">Manage your appointments and notifications</p>
            </div>
            <Link to="/doctors">
              <Button className="hero-gradient text-primary-foreground border-0">
                Book New Appointment
              </Button>
            </Link>
          </header>

          <div className="grid md:grid-cols-3 gap-8">
            
            {/* Appointments Section */}
            <div className="md:col-span-2 space-y-4">
              <h2 className="text-xl font-bold font-display flex items-center gap-2">
                <CalendarIcon className="w-5 h-5 text-primary" /> My Appointments
              </h2>
              
              {myAppointments.length === 0 ? (
                <div className="glass-card p-8 text-center text-muted-foreground">
                  You have no appointments.
                </div>
              ) : (
                <div className="space-y-4">
                  {myAppointments.map(apt => (
                    <div key={apt.id} className="glass-card p-5 flex items-center justify-between">
                      <div>
                        <h3 className="font-bold text-foreground text-lg">{getDoctorName(apt.doctorId)}</h3>
                        <p className="text-muted-foreground text-sm">{apt.date} at {apt.slot}</p>
                        <span className={`inline-block mt-2 px-2.5 py-1 rounded-full text-xs font-medium ${
                          apt.status === "Booked" ? "bg-primary/10 text-primary" :
                          apt.status === "Completed" ? "bg-success/10 text-success" :
                          "bg-destructive/10 text-destructive"
                        }`}>
                          {apt.status}
                        </span>
                      </div>
                      
                      {apt.status === "Booked" && (
                        <Button variant="outline" className="text-destructive border-destructive/30 hover:bg-destructive/10" onClick={() => handleCancel(apt.id)}>
                          <XCircle className="w-4 h-4 mr-2" /> Cancel
                        </Button>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Notifications Section */}
            <div className="space-y-4">
              <h2 className="text-xl font-bold font-display flex items-center gap-2">
                <Bell className="w-5 h-5 text-secondary" /> Notifications
                {unreadCount > 0 && (
                  <span className="bg-destructive text-destructive-foreground text-xs px-2 py-0.5 rounded-full">
                    {unreadCount} new
                  </span>
                )}
              </h2>
              
              <div className="glass-card p-4 space-y-4 max-h-[500px] overflow-y-auto">
                {myNotifications.length === 0 ? (
                  <p className="text-center text-sm text-muted-foreground py-4">No notifications yet.</p>
                ) : (
                  myNotifications.map(notif => (
                    <div 
                      key={notif.id} 
                      className={`p-3 rounded-lg text-sm transition-colors cursor-pointer ${notif.read ? 'bg-muted/30 text-muted-foreground' : 'bg-secondary/10 border border-secondary/30 text-foreground'}`}
                      onClick={() => !notif.read && markNotificationRead(notif.id)}
                    >
                      <p>{notif.message}</p>
                      <p className="text-xs mt-1 opacity-70">{new Date(notif.date).toLocaleString()}</p>
                    </div>
                  ))
                )}
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default PatientDashboard;
