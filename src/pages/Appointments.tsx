import { useState, useMemo } from "react";
import Navbar from "@/components/Navbar";
import { useSearchParams, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Calendar, Clock, User, CheckCircle } from "lucide-react";
import { toast } from "@/hooks/use-toast";
import { useAppContext } from "@/lib/store";
import { hospitals } from "@/data/mockData";

const Appointments = () => {
  const [searchParams] = useSearchParams();
  const doctorIdParam = searchParams.get("doctor");
  
  const { doctors, appointments, bookAppointment, patient } = useAppContext();
  const navigate = useNavigate();

  const [selectedDoctor, setSelectedDoctor] = useState<number>(
    doctorIdParam ? Number(doctorIdParam) : 0
  );
  const [selectedSlot, setSelectedSlot] = useState("");
  const [selectedDate, setSelectedDate] = useState("");
  const [booked, setBooked] = useState(false);

  const doctor = doctors.find((d) => d.doc_id === selectedDoctor);
  const hospitalName = doctor
    ? hospitals.find((h) => h.hos_id === (doctor.hospital_ids || [])[0])?.name
    : "";

  // Filter out slots that are already booked for this doctor on this date
  const availableSlots = useMemo(() => {
    if (!doctor || !selectedDate) return [];
    
    // Find appointments for this doctor on this date
    const bookedSlots = appointments
      .filter(a => a.doctorId === doctor.doc_id && a.date === selectedDate && a.status === "Booked")
      .map(a => a.slot);
      
    // Return only slots that aren't booked
    return (doctor.available_slots || []).filter(slot => !bookedSlots.includes(slot));
  }, [doctor, selectedDate, appointments]);

  const handleBook = () => {
    if (!patient) {
      toast({ title: "Please Login", description: "You must be logged in to book an appointment.", variant: "destructive" });
      navigate("/patient/login");
      return;
    }
    if (!selectedDoctor || !selectedSlot || !selectedDate) {
      toast({
        title: "Missing Info",
        description: "Please fill all fields",
        variant: "destructive",
      });
      return;
    }
    
    // Check if slot got booked just now by another session (simulation)
    const isBooked = appointments.some(a => a.doctorId === selectedDoctor && a.date === selectedDate && a.slot === selectedSlot && a.status === "Booked");
    if (isBooked) {
      toast({ title: "Slot Unavailable", description: "This slot was just booked by someone else. Please choose another slot.", variant: "destructive" });
      setSelectedSlot("");
      return;
    }

    bookAppointment({
      patientId: patient.id,
      doctorId: selectedDoctor,
      hospitalId: (doctor!.hospital_ids || [])[0] || 0,
      date: selectedDate,
      slot: selectedSlot
    });
    
    setBooked(true);
  };

  if (booked) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="pt-28 pb-16 flex items-center justify-center">
          <div className="glass-card p-10 text-center max-w-md animate-scale-in">
            <CheckCircle className="w-16 h-16 text-success mx-auto mb-4" />
            <h2 className="text-2xl font-bold font-display text-foreground">
              Appointment Confirmed!
            </h2>
            <p className="text-muted-foreground mt-2">
              Your appointment with <strong>{doctor?.name}</strong> at{" "}
              <strong>{hospitalName}</strong> is confirmed for{" "}
              <strong>{selectedDate}</strong> at <strong>{selectedSlot}</strong>
              .
            </p>
            <p className="text-sm text-muted-foreground mt-4">
              You can view and manage this appointment in your Dashboard.
            </p>
            <div className="mt-6 flex flex-col gap-3">
              <Button
                onClick={() => navigate("/patient/dashboard")}
                className="hero-gradient text-primary-foreground border-0"
              >
                Go to Dashboard
              </Button>
              <Button
                onClick={() => { setBooked(false); setSelectedSlot(""); }}
                variant="outline"
              >
                Book Another
              </Button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="pt-28 pb-16">
        <div className="container mx-auto px-4 max-w-2xl">
          <h1 className="text-3xl font-bold font-display text-foreground mb-2">
            Book <span className="text-gradient">Appointment</span>
          </h1>
          <p className="text-muted-foreground mb-8">
            Schedule a visit with your preferred doctor
          </p>

          <div className="space-y-6">
            {/* Doctor Selection */}
            <div className="glass-card p-5">
              <label className="text-sm font-medium text-foreground flex items-center gap-2 mb-3">
                <User className="w-4 h-4 text-primary" /> Select Doctor
              </label>
              <select
                value={selectedDoctor}
                onChange={(e) => {
                  setSelectedDoctor(Number(e.target.value));
                  setSelectedSlot("");
                }}
                className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground focus:ring-2 focus:ring-primary/30 outline-none"
              >
                <option value={0}>Choose a doctor...</option>
                {doctors.map((d) => (
                  <option key={d.doc_id} value={d.doc_id}>
                    {d.name} — {d.specialty} (⭐ {d.rating})
                  </option>
                ))}
              </select>
            </div>

            {/* Date */}
            <div className="glass-card p-5">
              <label className="text-sm font-medium text-foreground flex items-center gap-2 mb-3">
                <Calendar className="w-4 h-4 text-primary" /> Select Date
              </label>
              <input
                type="date"
                value={selectedDate}
                onChange={(e) => {
                  setSelectedDate(e.target.value);
                  setSelectedSlot(""); // reset slot when date changes
                }}
                min={new Date().toISOString().split("T")[0]}
                className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground focus:ring-2 focus:ring-primary/30 outline-none"
              />
            </div>

            {/* Time Slots */}
            {doctor && selectedDate && (
              <div className="glass-card p-5">
                <label className="text-sm font-medium text-foreground flex items-center gap-2 mb-3">
                  <Clock className="w-4 h-4 text-primary" /> Available Slots for {selectedDate}
                </label>
                {availableSlots.length > 0 ? (
                  <div className="flex flex-wrap gap-2">
                    {availableSlots.map((slot) => (
                      <button
                        key={slot}
                        onClick={() => setSelectedSlot(slot)}
                        className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                          selectedSlot === slot
                            ? "hero-gradient text-primary-foreground shadow-glow"
                            : "bg-muted text-muted-foreground hover:bg-primary/10 hover:text-primary"
                        }`}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-destructive">No slots available for this date. Please select another date.</p>
                )}
              </div>
            )}

            {/* Summary */}
            {doctor && selectedSlot && selectedDate && (
              <div className="glass-card p-5 border-l-4 border-l-primary animate-fade-in">
                <p className="text-sm font-medium text-foreground">
                  Appointment Summary
                </p>
                <p className="text-sm text-muted-foreground mt-1">
                  {doctor.name} • {doctor.specialty} • {hospitalName}
                </p>
                <p className="text-sm text-muted-foreground">
                  {selectedDate} at {selectedSlot}
                </p>
              </div>
            )}

            <Button
              onClick={handleBook}
              size="lg"
              className="w-full hero-gradient text-primary-foreground border-0 h-12 text-base font-semibold"
              disabled={!selectedDoctor || !selectedDate || !selectedSlot}
            >
              Confirm Appointment
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Appointments;
