import type { ReactNode } from "react";

// Small inline icons used inside the form fields
const ic = "w-4 h-4";
export const Icons = {
  user: (
    <svg className={ic} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></svg>
  ),
  mail: (
    <svg className={ic} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="4" width="20" height="16" rx="2" /><path d="m22 7-10 6L2 7" /></svg>
  ),
  phone: (
    <svg className={ic} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" /></svg>
  ),
  building: (
    <svg className={ic} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="4" y="2" width="16" height="20" rx="2" /><path d="M9 22v-4h6v4M8 6h.01M16 6h.01M8 10h.01M16 10h.01M8 14h.01M16 14h.01" /></svg>
  ),
  globe: (
    <svg className={ic} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" /></svg>
  ),
  pin: (
    <svg className={ic} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></svg>
  ),
  calendar: (
    <svg className={ic} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" /><path d="M16 2v4M8 2v4M3 10h18" /></svg>
  ),
  users: (
    <svg className={ic} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" /></svg>
  ),
  upload: (
    <svg className={ic} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12" /></svg>
  ),
};

export const NIGERIAN_STATES = [
  "Abia", "Adamawa", "Akwa Ibom", "Anambra", "Bauchi", "Bayelsa", "Benue",
  "Borno", "Cross River", "Delta", "Ebonyi", "Edo", "Ekiti", "Enugu", "FCT - Abuja",
  "Gombe", "Imo", "Jigawa", "Kaduna", "Kano", "Katsina", "Kebbi", "Kogi", "Kwara",
  "Lagos", "Nasarawa", "Niger", "Ogun", "Ondo", "Osun", "Oyo", "Plateau", "Rivers",
  "Sokoto", "Taraba", "Yobe", "Zamfara",
];

export type FieldKind =
  | "text" | "email" | "tel" | "number" | "date" | "url"
  | "textarea" | "select" | "file";

export type Field = {
  name: string;
  label: string;
  kind: FieldKind;
  required?: boolean;
  icon?: ReactNode;
  options?: string[];
  colSpan?: 1 | 2;
  role?: "name" | "email" | "phone" | "org";
};

export type RegistrationType = {
  value: string;
  label: string;
  blurb: string;
  fields: Field[];
};

const email: Field = { name: "email", label: "Email Address", kind: "email", required: true, icon: Icons.mail, role: "email" };
const phone: Field = { name: "phone", label: "Phone Number", kind: "tel", required: true, icon: Icons.phone, role: "phone" };

export const registrationTypes: RegistrationType[] = [
  {
    value: "visitor",
    label: "Visitor Registration",
    blurb: "For students, teachers, parents, and anyone visiting the exhibition.",
    fields: [
      { name: "fullName", label: "Full Name", kind: "text", required: true, icon: Icons.user, role: "name" },
      phone,
      email,
      { name: "organisation", label: "Organisation / School", kind: "text", icon: Icons.building, role: "org" },
      { name: "category", label: "Category", kind: "select", required: true, options: ["Student", "Teacher", "Parent", "Author", "Publisher", "Bookseller", "Librarian", "General Visitor"] },
      { name: "state", label: "State", kind: "select", options: NIGERIAN_STATES },
      { name: "referral", label: "How did you hear about the exhibition?", kind: "select", colSpan: 2, options: ["Social Media", "Friend / Colleague", "School", "Email", "Website", "Newspaper", "Radio / TV", "Other"] },
    ],
  },
  {
    value: "exhibitor",
    label: "Exhibitor Registration",
    blurb: "For publishers, booksellers, and companies showcasing at the fair.",
    fields: [
      { name: "organisation", label: "Organisation Name", kind: "text", required: true, icon: Icons.building, role: "org" },
      { name: "fullName", label: "Contact Person", kind: "text", required: true, icon: Icons.user, role: "name" },
      phone,
      email,
      { name: "website", label: "Website / Social Media", kind: "url", icon: Icons.globe },
      { name: "productCategory", label: "Product / Service Category", kind: "select", options: ["Publishing", "Bookselling", "Printing", "Education Technology", "Stationery", "School Supplies", "Digital Library", "Literary Organisation", "NGO", "Other"] },
      { name: "boothCategory", label: "Preferred Booth Category", kind: "select", options: ["Standard", "Premium", "Corner", "Custom"] },
      { name: "logo", label: "Upload Logo", kind: "file", icon: Icons.upload },
      { name: "payment", label: "Payment Evidence", kind: "file", icon: Icons.upload },
      { name: "specialRequests", label: "Special Requests", kind: "textarea", colSpan: 2 },
    ],
  },
  {
    value: "school",
    label: "School Registration",
    blurb: "Bring your students and teachers to explore the exhibition.",
    fields: [
      { name: "organisation", label: "School Name", kind: "text", required: true, icon: Icons.building, role: "org" },
      { name: "schoolAddress", label: "School Address", kind: "text", icon: Icons.pin, colSpan: 2 },
      { name: "fullName", label: "Contact Person", kind: "text", required: true, icon: Icons.user, role: "name" },
      phone,
      email,
      { name: "students", label: "Number of Students Expected", kind: "number", icon: Icons.users },
      { name: "teachers", label: "Number of Teachers Expected", kind: "number", icon: Icons.users },
      { name: "activities", label: "Interest in Quiz / Debate / Activities", kind: "select", options: ["Yes", "No", "Maybe"] },
      { name: "arrivalDate", label: "Arrival Date", kind: "date", icon: Icons.calendar },
      { name: "specialRequests", label: "Special Requests", kind: "textarea", colSpan: 2 },
    ],
  },
  {
    value: "sponsor",
    label: "Sponsor / Partner Registration",
    blurb: "Support the exhibition through sponsorship or partnership.",
    fields: [
      { name: "organisation", label: "Organisation Name", kind: "text", required: true, icon: Icons.building, role: "org" },
      { name: "fullName", label: "Contact Person", kind: "text", required: true, icon: Icons.user, role: "name" },
      phone,
      email,
      { name: "interest", label: "Sponsorship / Partnership Interest", kind: "select", options: ["Sponsorship", "Partnership", "Both"] },
      { name: "sponsorCategory", label: "Preferred Sponsorship Category", kind: "select", colSpan: 2, options: ["Official Digital Library Partner", "Official Reading and Literacy Partner", "Official Technology and Digital Learning Partner", "Media Partner", "Printing Sponsor", "Refreshment Sponsor", "Internet / WiFi Sponsor", "Student Competition Sponsor", "Book Donation Partner"] },
      { name: "logo", label: "Organisation Logo Upload", kind: "file", icon: Icons.upload },
      { name: "message", label: "Message / Proposal", kind: "textarea", colSpan: 2 },
    ],
  },
  {
    value: "media",
    label: "Media Registration",
    blurb: "For TV, radio, print, online, and social media coverage.",
    fields: [
      { name: "organisation", label: "Media Organisation", kind: "text", required: true, icon: Icons.building, role: "org" },
      { name: "fullName", label: "Contact Person", kind: "text", required: true, icon: Icons.user, role: "name" },
      phone,
      email,
      { name: "mediaType", label: "Media Type", kind: "select", options: ["TV", "Radio", "Print", "Online", "Blog", "Social Media"] },
      { name: "coverage", label: "Coverage Interest", kind: "text" },
      { name: "specialRequests", label: "Special Requests", kind: "textarea", colSpan: 2 },
    ],
  },
  {
    value: "volunteer",
    label: "Volunteer Registration",
    blurb: "Join the team and help make the exhibition happen.",
    fields: [
      { name: "fullName", label: "Full Name", kind: "text", required: true, icon: Icons.user, role: "name" },
      phone,
      email,
      { name: "areaOfInterest", label: "Area of Interest", kind: "select", options: ["Registration", "Logistics", "Ushering", "Media", "Technical", "Hospitality", "General"] },
      { name: "availability", label: "Availability", kind: "select", options: ["Day 1", "Day 2", "Day 3", "All Days"] },
      { name: "experience", label: "Experience, if any", kind: "textarea", colSpan: 2 },
    ],
  },
  {
    value: "speaker",
    label: "Speaker / Panelist Registration",
    blurb: "Share your expertise on stage at the exhibition.",
    fields: [
      { name: "fullName", label: "Full Name", kind: "text", required: true, icon: Icons.user, role: "name" },
      phone,
      email,
      { name: "organisation", label: "Organisation", kind: "text", icon: Icons.building, role: "org" },
      { name: "position", label: "Position", kind: "text" },
      { name: "topic", label: "Session Topic", kind: "text", colSpan: 2 },
      { name: "bio", label: "Short Bio", kind: "textarea", colSpan: 2 },
    ],
  },
];
