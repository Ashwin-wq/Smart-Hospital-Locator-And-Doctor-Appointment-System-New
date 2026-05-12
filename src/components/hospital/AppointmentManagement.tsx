import { useAppContext } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { CheckCircle, XCircle } from "lucide-react";
import { toast } from "@/hooks/use-toast";

const AppointmentManagement = () => {
  const { appointments, doctors, hospitalUser, completeAppointment, cancelAppointment } = useAppContext();

  // Filter appointments for this hospital's doctors or this hospital directly
  const hospitalAppointments = appointments.filter(a => a.hospitalId === hospitalUser?.hos_id);

  const getDoctorName = (docId: number) => {
    return doctors.find(d => d.doc_id === docId)?.name || "Unknown Doctor";
  };

  const handleComplete = (id: string) => {
    completeAppointment(id);
    toast({ title: "Appointment Completed", description: "The appointment has been marked as completed." });
  };

  const handleCancel = (id: string) => {
    cancelAppointment(id, "Hospital");
    toast({ title: "Appointment Cancelled", description: "We will attempt to reassign the patient automatically." });
  };

  return (
    <div className="animate-fade-in space-y-6">
      <h2 className="text-2xl font-bold font-display text-foreground">Appointments</h2>
      
      {hospitalAppointments.length === 0 ? (
        <div className="glass-card p-10 text-center text-muted-foreground">
          No appointments found.
        </div>
      ) : (
        <div className="glass-card overflow-hidden">
          <table className="w-full text-left text-sm">
            <thead className="bg-muted/50 text-muted-foreground">
              <tr>
                <th className="p-4 font-medium">Date & Time</th>
                <th className="p-4 font-medium">Doctor</th>
                <th className="p-4 font-medium">Status</th>
                <th className="p-4 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {hospitalAppointments.map(apt => (
                <tr key={apt.id} className="hover:bg-muted/20 transition-colors">
                  <td className="p-4">
                    <div className="font-medium text-foreground">{apt.date}</div>
                    <div className="text-muted-foreground">{apt.slot}</div>
                  </td>
                  <td className="p-4">
                    <div className="font-medium text-foreground">{getDoctorName(apt.doctorId)}</div>
                  </td>
                  <td className="p-4">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                      apt.status === "Booked" ? "bg-primary/10 text-primary" :
                      apt.status === "Completed" ? "bg-success/10 text-success" :
                      "bg-destructive/10 text-destructive"
                    }`}>
                      {apt.status}
                    </span>
                  </td>
                  <td className="p-4 text-right">
                    {apt.status === "Booked" && (
                      <div className="flex justify-end gap-2">
                        <Button size="sm" variant="outline" className="text-success border-success/30 hover:bg-success/10" onClick={() => handleComplete(apt.id)}>
                          <CheckCircle className="w-4 h-4 mr-1" /> Complete
                        </Button>
                        <Button size="sm" variant="outline" className="text-destructive border-destructive/30 hover:bg-destructive/10" onClick={() => handleCancel(apt.id)}>
                          <XCircle className="w-4 h-4 mr-1" /> Cancel
                        </Button>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default AppointmentManagement;
