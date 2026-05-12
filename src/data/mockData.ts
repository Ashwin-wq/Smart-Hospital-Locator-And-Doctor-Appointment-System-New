export interface Hospital {
  hos_id: number;
  name: string;
  address: string;
  phone: string;
  latitude: number;
  longitude: number;
  emergency_beds: number;
  total_beds: number;
  rating: number;
  departments: string[];
  price_range: string;
  is_emergency: boolean;
  password?: string; // added for login
}

export interface Doctor {
  doc_id: number;
  name: string;
  email: string;
  phone: string;
  specialty: string;
  rating: number;
  hospital_ids: number[];
  available_slots: string[];
  image?: string;
  experience?: string;
  fee?: number;
  workingDays?: string[];
}

export interface Specialty {
  spec_id: number;
  name: string;
  icon: string;
}

export const specialties: Specialty[] = [
  { spec_id: 1, name: "Cardiology", icon: "❤️" },
  { spec_id: 2, name: "Neurology", icon: "🧠" },
  { spec_id: 3, name: "Orthopedics", icon: "🦴" },
  { spec_id: 4, name: "Pediatrics", icon: "👶" },
  { spec_id: 5, name: "Dermatology", icon: "🩺" },
  { spec_id: 6, name: "Endocrinology", icon: "💉" },
  { spec_id: 7, name: "Ophthalmology", icon: "👁️" },
  { spec_id: 8, name: "General Medicine", icon: "🏥" },
  { spec_id: 9, name: "ENT", icon: "👂" },
  { spec_id: 10, name: "Gynecology", icon: "👩‍⚕️" },
  { spec_id: 11, name: "Urology", icon: "🚽" },
  { spec_id: 12, name: "Psychiatry", icon: "🧠" },
  { spec_id: 13, name: "Gastroenterology", icon: "🥖" },
  { spec_id: 14, name: "Dentistry", icon: "🦷" },
  { spec_id: 15, name: "Pulmonology", icon: "🫁" },
  { spec_id: 16, name: "Oncology", icon: "🎗️" },
];

export const hospitals: Hospital[] = [
  {
    hos_id: 1,
    name: "Hindu Mission Hospital",
    address: "GST Road, Tambaram West, Chennai, Tamil Nadu",
    phone: "+91 44 2226 2244",
    latitude: 12.9230,
    longitude: 80.1118,
    emergency_beds: 15,
    total_beds: 250,
    rating: 4.6,
    departments: ["Cardiology", "Neurology", "Orthopedics", "General Medicine"],
    price_range: "₹300 - ₹1500",
    is_emergency: true,
    password: "password123"
  },
  {
    hos_id: 2,
    name: "Bethesda Hospital",
    address: "Tambaram East, Chennai, Tamil Nadu",
    phone: "+91 44 2239 1234",
    latitude: 12.9240,
    longitude: 80.1050,
    emergency_beds: 5,
    total_beds: 100,
    rating: 4.1,
    departments: ["General Medicine", "Pediatrics", "Gynecology"],
    price_range: "₹200 - ₹1000",
    is_emergency: true,
    password: "password123"
  },
  {
    hos_id: 3,
    name: "Christudas Hospital",
    address: "Tambaram Sanatorium, Chennai, Tamil Nadu",
    phone: "+91 44 2241 5678",
    latitude: 12.9300,
    longitude: 80.1150,
    emergency_beds: 10,
    total_beds: 180,
    rating: 4.4,
    departments: ["Orthopedics", "ENT", "Ophthalmology", "General Medicine"],
    price_range: "₹400 - ₹1200",
    is_emergency: true,
    password: "password123"
  },
  {
    hos_id: 4,
    name: "Deepam Hospital",
    address: "Muthurangam Road, Tambaram West, Chennai, Tamil Nadu",
    phone: "+91 44 2226 5500",
    latitude: 12.9245,
    longitude: 80.1120,
    emergency_beds: 8,
    total_beds: 150,
    rating: 4.2,
    departments: ["Cardiology", "Neurology", "Pediatrics", "General Medicine"],
    price_range: "₹300 - ₹1100",
    is_emergency: true,
    password: "password123"
  },
  {
    hos_id: 5,
    name: "CareRoute Medical Center",
    address: "CareRoute Park, Kattankulathur, Tamil Nadu",
    phone: "+91 44 2745 5000",
    latitude: 12.8231,
    longitude: 80.0442,
    emergency_beds: 12,
    total_beds: 200,
    rating: 4.5,
    departments: ["Cardiology", "Neurology", "Orthopedics", "Pediatrics", "General Medicine"],
    price_range: "₹500 - ₹2000",
    is_emergency: true,
    password: "password123"
  },
];

export const doctors: Doctor[] = [
  { doc_id: 1, name: "Dr. Anitha Rajan", email: "anitha@careroute.com", phone: "+91 98765 43210", specialty: "Cardiology", rating: 4.8, hospital_ids: [1], available_slots: ["09:00", "10:00", "11:00", "14:00", "15:00"], experience: "15 Years", fee: 1000, workingDays: ["Monday", "Wednesday", "Friday"] },
  { doc_id: 2, name: "Dr. Karthik Venkatesh", email: "karthik@apollo.com", phone: "+91 98765 43211", specialty: "Neurology", rating: 4.9, hospital_ids: [3], available_slots: ["10:00", "11:00", "14:00", "16:00"], experience: "12 Years", fee: 1500, workingDays: ["Tuesday", "Thursday", "Saturday"] },
  { doc_id: 3, name: "Dr. Priya Sharma", email: "priya@miot.com", phone: "+91 98765 43212", specialty: "Orthopedics", rating: 4.7, hospital_ids: [4], available_slots: ["09:00", "10:30", "13:00", "15:30"], experience: "10 Years", fee: 800, workingDays: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"] },
  { doc_id: 4, name: "Dr. Suresh Kumar", email: "suresh@careroute.com", phone: "+91 98765 43213", specialty: "Pediatrics", rating: 4.6, hospital_ids: [1, 2], available_slots: ["08:00", "09:30", "11:00", "14:00"], experience: "8 Years", fee: 600, workingDays: ["Monday", "Thursday"] },
  { doc_id: 5, name: "Dr. Lakshmi Narayanan", email: "lakshmi@sundaram.com", phone: "+91 98765 43214", specialty: "Dermatology", rating: 4.5, hospital_ids: [5], available_slots: ["10:00", "11:30", "14:00", "16:00"], experience: "20 Years", fee: 1200, workingDays: ["Wednesday", "Friday", "Saturday"] },
  { doc_id: 6, name: "Dr. Rajesh Iyer", email: "rajesh@apollo.com", phone: "+91 98765 43215", specialty: "Endocrinology", rating: 4.7, hospital_ids: [3], available_slots: ["09:00", "11:00", "14:30", "16:00"], experience: "18 Years", fee: 1800, workingDays: ["Monday", "Tuesday", "Friday"] },
  
  // 20 new doctors added
  { doc_id: 7, name: "Dr. Arjun Reddy", email: "arjun.reddy@apollo.com", phone: "+91 98765 43216", specialty: "Orthopedics", rating: 4.6, hospital_ids: [3], available_slots: ["09:00", "10:00", "11:30"], experience: "14 Years", fee: 1400, workingDays: ["Monday", "Wednesday", "Friday"] },
  { doc_id: 8, name: "Dr. Sunita Menon", email: "sunita.menon@sundaram.com", phone: "+91 98765 43217", specialty: "Gynecology", rating: 4.9, hospital_ids: [5], available_slots: ["10:00", "12:00", "14:00", "16:00"], experience: "22 Years", fee: 900, workingDays: ["Monday", "Tuesday", "Thursday", "Friday"] },
  { doc_id: 9, name: "Dr. Vivek Anand", email: "vivek.anand@miot.com", phone: "+91 98765 43218", specialty: "General Medicine", rating: 4.4, hospital_ids: [4], available_slots: ["08:30", "10:30", "13:30"], experience: "9 Years", fee: 500, workingDays: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"] },
  { doc_id: 10, name: "Dr. Meera Krishnan", email: "meera.krishnan@careroute.com", phone: "+91 98765 43219", specialty: "ENT", rating: 4.8, hospital_ids: [1], available_slots: ["11:00", "15:00", "16:30"], experience: "11 Years", fee: 700, workingDays: ["Tuesday", "Thursday", "Saturday"] },
  { doc_id: 11, name: "Dr. Prakash Rao", email: "prakash.rao@apollo.com", phone: "+91 98765 43220", specialty: "Cardiology", rating: 4.7, hospital_ids: [3], available_slots: ["09:00", "11:00", "14:00"], experience: "17 Years", fee: 1600, workingDays: ["Monday", "Wednesday", "Thursday"] },
  { doc_id: 12, name: "Dr. Sarah Thomas", email: "sarah.thomas@sundaram.com", phone: "+91 98765 43221", specialty: "Pediatrics", rating: 4.5, hospital_ids: [5], available_slots: ["10:00", "12:00", "15:00"], experience: "13 Years", fee: 650, workingDays: ["Monday", "Wednesday", "Friday"] },
  { doc_id: 13, name: "Dr. Ravi Teja", email: "ravi.teja@miot.com", phone: "+91 98765 43222", specialty: "Gastroenterology", rating: 4.8, hospital_ids: [4], available_slots: ["09:30", "11:30", "14:30"], experience: "16 Years", fee: 1100, workingDays: ["Tuesday", "Thursday", "Saturday"] },
  { doc_id: 14, name: "Dr. Nisha Patel", email: "nisha.patel@apollo.com", phone: "+91 98765 43223", specialty: "Ophthalmology", rating: 4.6, hospital_ids: [3], available_slots: ["10:30", "12:30", "15:30"], experience: "14 Years", fee: 800, workingDays: ["Monday", "Tuesday", "Wednesday"] },
  { doc_id: 15, name: "Dr. Vikram Singh", email: "vikram.singh@careroute.com", phone: "+91 98765 43224", specialty: "Urology", rating: 4.7, hospital_ids: [1], available_slots: ["09:00", "10:30", "14:00"], experience: "19 Years", fee: 1300, workingDays: ["Thursday", "Friday", "Saturday"] },
  { doc_id: 16, name: "Dr. Anjali Desai", email: "anjali.desai@sundaram.com", phone: "+91 98765 43225", specialty: "Psychiatry", rating: 4.9, hospital_ids: [5], available_slots: ["11:00", "13:00", "15:00", "17:00"], experience: "21 Years", fee: 1500, workingDays: ["Monday", "Wednesday", "Friday"] },
  { doc_id: 17, name: "Dr. Sanjay Gupta", email: "sanjay.gupta@apollo.com", phone: "+91 98765 43226", specialty: "Oncology", rating: 4.8, hospital_ids: [3], available_slots: ["09:00", "12:00", "15:00"], experience: "25 Years", fee: 2500, workingDays: ["Tuesday", "Thursday", "Saturday"] },
  { doc_id: 18, name: "Dr. Ritu Sharma", email: "ritu.sharma@miot.com", phone: "+91 98765 43227", specialty: "Dentistry", rating: 4.4, hospital_ids: [4], available_slots: ["10:00", "11:30", "14:30"], experience: "8 Years", fee: 400, workingDays: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"] },
  { doc_id: 19, name: "Dr. Ashok Kumar", email: "ashok.kumar@careroute.com", phone: "+91 98765 43228", specialty: "General Medicine", rating: 4.5, hospital_ids: [1], available_slots: ["08:00", "09:30", "11:00"], experience: "10 Years", fee: 550, workingDays: ["Monday", "Tuesday", "Thursday"] },
  { doc_id: 20, name: "Dr. Sneha Reddy", email: "sneha.reddy@apollo.com", phone: "+91 98765 43229", specialty: "Pulmonology", rating: 4.7, hospital_ids: [3], available_slots: ["10:30", "12:30", "16:00"], experience: "15 Years", fee: 1200, workingDays: ["Wednesday", "Friday", "Saturday"] },
  { doc_id: 21, name: "Dr. Manish Malhotra", email: "manish.m@sundaram.com", phone: "+91 98765 43230", specialty: "Dermatology", rating: 4.6, hospital_ids: [5], available_slots: ["09:30", "11:00", "14:30"], experience: "12 Years", fee: 850, workingDays: ["Tuesday", "Thursday"] },
  { doc_id: 22, name: "Dr. Kiran Bedi", email: "kiran.bedi@miot.com", phone: "+91 98765 43231", specialty: "Neurology", rating: 4.9, hospital_ids: [4], available_slots: ["10:00", "13:00", "16:00"], experience: "20 Years", fee: 2000, workingDays: ["Monday", "Wednesday", "Friday"] },
  { doc_id: 23, name: "Dr. Deepak Chahar", email: "deepak.c@apollo.com", phone: "+91 98765 43232", specialty: "Orthopedics", rating: 4.5, hospital_ids: [3], available_slots: ["09:00", "11:30", "14:30"], experience: "14 Years", fee: 1100, workingDays: ["Tuesday", "Thursday", "Saturday"] },
  { doc_id: 24, name: "Dr. Swati Singh", email: "swati.singh@careroute.com", phone: "+91 98765 43233", specialty: "Pediatrics", rating: 4.8, hospital_ids: [1], available_slots: ["10:30", "12:30", "15:30"], experience: "16 Years", fee: 750, workingDays: ["Monday", "Wednesday", "Friday"] },
  { doc_id: 25, name: "Dr. Rahul Dravid", email: "rahul.d@sundaram.com", phone: "+91 98765 43234", specialty: "ENT", rating: 4.7, hospital_ids: [5], available_slots: ["09:30", "11:30", "14:00"], experience: "18 Years", fee: 950, workingDays: ["Tuesday", "Thursday", "Saturday"] },
  { doc_id: 26, name: "Dr. Neha Dhupia", email: "neha.d@miot.com", phone: "+91 98765 43235", specialty: "Gynecology", rating: 4.6, hospital_ids: [4], available_slots: ["10:00", "13:00", "16:00"], experience: "13 Years", fee: 1050, workingDays: ["Monday", "Wednesday", "Friday"] }
];

export const getDistance = (
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number,
): number => {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return Math.round(R * c * 10) / 10;
};
