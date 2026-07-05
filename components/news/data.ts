export type Article = {
  slug: string;
  image: string;
  date: string;
  category: string;
  location: string;
  title: string;
  excerpt: string;
  body: string[];
};

export const articles: Article[] = [
  {
    slug: "fortham-2026-announced",
    image: "/carousel_exhibition.png",
    date: "July 2026",
    category: "Event Updates",
    location: "Novare Central Mall, Abuja",
    title: "Fortham 2026 Announced for September in Abuja",
    excerpt:
      "The inaugural Fortham National Education and Book Exhibition will hold from 17th to 19th September 2026 at Novare Central Mall, Wuse Zone 5, Abuja.",
    body: [
      "The Fortham National Education and Book Exhibition has officially been announced for the 17th to 19th of September 2026, holding at Novare Central Mall, Wuse Zone 5, Abuja.",
      "The three-day national platform brings together publishers, schools, authors, booksellers, librarians, educators, government agencies, and book lovers for exhibition, learning, networking, and knowledge sharing.",
      "Organised by Fortham Publishers Limited, the exhibition is designed to strengthen Nigeria's reading culture, promote access to credible educational resources, and connect stakeholders across the education and book ecosystem.",
      "Registration for visitors, exhibitors, schools, sponsors, media, and volunteers is now open. More announcements on speakers, programme, and confirmed exhibitors will follow in the coming weeks.",
    ],
  },
  {
    slug: "exhibitor-registration-open",
    image: "/carousel_man.png",
    date: "August 2026",
    category: "Press Releases",
    location: "Online",
    title: "Exhibitor Registration Now Open",
    excerpt:
      "Publishers, booksellers, and education companies can now reserve their booths ahead of the national exhibition.",
    body: [
      "Exhibitor registration for the Fortham National Education and Book Exhibition 2026 is now open. Publishers, booksellers, printers, education technology companies, and related organisations can reserve their booths.",
      "Exhibiting offers direct access to schools and institutional buyers, visibility before educators and book lovers, opportunities for book sales, and networking with the wider education and publishing community.",
      "Each exhibitor listing includes a logo, organisation name, short description, product category, and booth number once assigned. Early registration is encouraged as booth space is limited.",
    ],
  },
  {
    slug: "schools-invited-guided-visits",
    image: "/carousel_lady.png",
    date: "August 2026",
    category: "School Participation News",
    location: "Abuja",
    title: "Schools Invited to Register for Guided Visits",
    excerpt:
      "Schools across the nation can register their students and teachers for guided exhibition visits and activities.",
    body: [
      "Schools across Nigeria are invited to register for guided visits to the Fortham National Education and Book Exhibition 2026.",
      "Participating schools gain access to quality books and learning resources, direct interaction with publishers and booksellers, and the chance to take part in quiz competitions, debates, reading activities, and educational talks.",
      "School registration is available through the exhibition website. Schools can indicate their expected number of students and teachers, preferred arrival date, and interest in competitions and activities.",
    ],
  },
  {
    slug: "book-launches-and-author-interactions",
    image: "/hero-speaker.png",
    date: "September 2026",
    category: "Exhibitor Spotlights",
    location: "Main Exhibition Hall",
    title: "Book Launches and Author Interactions Planned",
    excerpt:
      "Readings, signings, and book launches will bring students and readers face to face with celebrated authors.",
    body: [
      "The exhibition programme will feature live book launches and author interaction sessions across all three days.",
      "Students and book lovers will have the opportunity to meet celebrated authors through readings, signings, and meet-and-greet sessions, while publishers unveil new titles on a national stage.",
      "These sessions form part of the exhibition's mission to promote reading culture and create meaningful engagement between authors and their audiences.",
    ],
  },
];

export function getArticle(slug: string) {
  return articles.find((a) => a.slug === slug);
}
