/** Everything here is placeholder text. Replace it with the teacher's real details. */
export const site = {
  name: "ChemClass",
  tagline: "Chemistry, one day at a time",
  teacher: {
    name: "Your Teacher's Name",
    title: "Chemistry teacher",
    bio: "Add a short introduction here: qualifications, years of teaching, exams you prepare students for, and how you teach.",
    highlights: ["Add a qualification", "Add teaching experience", "Add a teaching approach"],
  },
  contact: { email: "hello@example.com", phone: "+91 00000 00000", address: "City, State, India" },
  // Add real quotes (with permission). The section stays hidden while this is empty.
  testimonials: [] as { name: string; quote: string }[],
  faqs: [
    { q: "When do the lessons unlock?", a: "All published lessons unlock as soon as your payment is confirmed." },
    { q: "How long do I have access?", a: "For life. One payment, no renewal." },
    { q: "Can I study on my phone?", a: "Yes. The site is designed for phones first." },
    { q: "Can I download the videos?", a: "Videos stream online. Notes and test papers can be downloaded." },
    { q: "Who can enrol?", a: "Students aged 18 or older." },
    { q: "How can I pay?", a: "UPI, cards and net banking, once online payments open." },
  ],
};
