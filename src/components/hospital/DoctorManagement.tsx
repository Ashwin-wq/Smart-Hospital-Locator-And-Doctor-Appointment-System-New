import { useState } from "react";
import { useAppContext } from "@/lib/store";
import { Doctor } from "@/data/mockData";
import { Button } from "@/components/ui/button";
import { Trash2, Edit, Plus } from "lucide-react";
import { toast } from "@/hooks/use-toast";

const DoctorManagement = () => {
  const { doctors, hospitalUser, addDoctor, deleteDoctor, editDoctor } = useAppContext();
  const [isEditing, setIsEditing] = useState(false);
  const [currentDoc, setCurrentDoc] = useState<Partial<Doctor>>({});

  const hospitalDoctors = doctors.filter(d => d.hospital_ids.includes(hospitalUser?.hos_id || 0));

  const handleSave = () => {
    if (!currentDoc.name || !currentDoc.specialty) {
      toast({ title: "Error", description: "Name and Specialty are required.", variant: "destructive" });
      return;
    }

    if (currentDoc.doc_id) {
      editDoctor(currentDoc as Doctor);
      toast({ title: "Updated", description: "Doctor details updated successfully." });
    } else {
      addDoctor({
        ...(currentDoc as Omit<Doctor, "doc_id">),
        hospital_ids: [hospitalUser!.hos_id],
        rating: 5.0, // Default for new doctors
        available_slots: currentDoc.available_slots || [],
      });
      toast({ title: "Added", description: "New doctor added successfully." });
    }
    setIsEditing(false);
    setCurrentDoc({});
  };

  if (isEditing) {
    return (
      <div className="animate-fade-in space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold font-display text-foreground">
            {currentDoc.doc_id ? "Edit Doctor" : "Add New Doctor"}
          </h2>
          <Button variant="outline" onClick={() => setIsEditing(false)}>Cancel</Button>
        </div>

        <div className="glass-card p-6 grid md:grid-cols-2 gap-6">
          <div>
            <label className="text-sm font-medium mb-1 block">Name</label>
            <input type="text" value={currentDoc.name || ""} onChange={e => setCurrentDoc({...currentDoc, name: e.target.value})} className="w-full px-4 py-2 rounded-lg border bg-background" />
          </div>
          <div>
            <label className="text-sm font-medium mb-1 block">Specialty</label>
            <input type="text" value={currentDoc.specialty || ""} onChange={e => setCurrentDoc({...currentDoc, specialty: e.target.value})} className="w-full px-4 py-2 rounded-lg border bg-background" />
          </div>
          <div>
            <label className="text-sm font-medium mb-1 block">Email</label>
            <input type="email" value={currentDoc.email || ""} onChange={e => setCurrentDoc({...currentDoc, email: e.target.value})} className="w-full px-4 py-2 rounded-lg border bg-background" />
          </div>
          <div>
            <label className="text-sm font-medium mb-1 block">Phone</label>
            <input type="text" value={currentDoc.phone || ""} onChange={e => setCurrentDoc({...currentDoc, phone: e.target.value})} className="w-full px-4 py-2 rounded-lg border bg-background" />
          </div>
          <div>
            <label className="text-sm font-medium mb-1 block">Fee (₹)</label>
            <input type="number" value={currentDoc.fee || ""} onChange={e => setCurrentDoc({...currentDoc, fee: Number(e.target.value)})} className="w-full px-4 py-2 rounded-lg border bg-background" />
          </div>
          <div>
            <label className="text-sm font-medium mb-1 block">Available Slots (comma separated)</label>
            <input type="text" value={currentDoc.available_slots?.join(", ") || ""} onChange={e => setCurrentDoc({...currentDoc, available_slots: e.target.value.split(",").map(s => s.trim())})} className="w-full px-4 py-2 rounded-lg border bg-background" placeholder="09:00, 10:30, 14:00" />
          </div>
        </div>
        <Button onClick={handleSave} className="bg-secondary text-secondary-foreground hover:bg-secondary/90">Save Doctor</Button>
      </div>
    );
  }

  return (
    <div className="animate-fade-in space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold font-display text-foreground">Manage Doctors</h2>
        <Button onClick={() => { setCurrentDoc({}); setIsEditing(true); }} className="bg-secondary text-secondary-foreground hover:bg-secondary/90">
          <Plus className="w-4 h-4 mr-2" /> Add Doctor
        </Button>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {hospitalDoctors.map(doc => (
          <div key={doc.doc_id} className="glass-card p-5 relative group">
            <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
              <button onClick={() => { setCurrentDoc(doc); setIsEditing(true); }} className="p-2 bg-primary/10 text-primary rounded-md hover:bg-primary/20">
                <Edit className="w-4 h-4" />
              </button>
              <button onClick={() => { deleteDoctor(doc.doc_id); toast({title:"Deleted", description:"Doctor removed."}); }} className="p-2 bg-destructive/10 text-destructive rounded-md hover:bg-destructive/20">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
            
            <h3 className="text-lg font-bold text-foreground pr-16">{doc.name}</h3>
            <p className="text-sm text-primary font-medium">{doc.specialty}</p>
            
            <div className="mt-4 space-y-2 text-sm text-muted-foreground">
              <p>Email: {doc.email}</p>
              <p>Fee: ₹{doc.fee || "N/A"}</p>
              <p>Slots: {doc.available_slots?.length || 0} available</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DoctorManagement;
