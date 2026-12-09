export const slides = [
  { img: "/images/hero-1.jpg", title: "Security you can count on, day and night", text: "SIA-licensed officers for offices, retail and construction sites across London." },
  { img: "/images/hero-2.jpg", title: "Mobile patrols that keep sites safe", text: "Marked vehicles, random visits and a report after every patrol." },
  { img: "/images/hero-3.jpg", title: "Key holding and alarm response", text: "We hold your keys and attend alarms within 30 minutes, any time." },
];

export const services = [
  { name: "Manned guarding", text: "Trained officers on site, from a single night shift to round-the-clock cover.", img: "/services/service-1.jpg", href: "/security-guarding" },
  { name: "Mobile patrols", text: "Random patrol visits with photo reports sent to you the same night.", img: "/services/service-2.jpg", href: "/security-guarding" },
  { name: "Key holding", text: "Your keys held safely and alarms answered within 30 minutes.", img: "/services/service-3.jpg", href: "/security-guarding" },
];

export const stats = [
  { to: 140, label: "officers" },
  { to: 250, label: "sites protected" },
  { to: 12, label: "years in London" },
  { to: 30, label: "minute alarm response" },
];

export const testimonials = [
  { quote: "Northgate have guarded our Shoreditch office for four years. Not one missed shift.", name: "Facilities manager, tech company" },
  { quote: "The patrol reports are clear and arrive before I wake up.", name: "Owner, retail park" },
  { quote: "They took over a difficult construction site at two days' notice.", name: "Project manager, contractor" },
];

export const team = [
  { name: "Sarah Okafor", role: "Managing director", img: "/images/team/team-1.jpg" },
  { name: "James Patel", role: "Operations manager", img: "/images/team/team-2.jpg" },
  { name: "Aisha Rahman", role: "Head of training", img: "/images/team/team-3.jpg" },
  { name: "Tom Hughes", role: "Control room lead", img: "/images/team/team-4.jpg" },
];

export const posts = [
  { title: "How to choose a security company for your office", date: "2 Dec 2026", img: "/images/blog/post-1.jpg", href: "/about" },
  { title: "What SIA licensing means for your site", date: "18 Nov 2026", img: "/images/blog/post-2.jpg", href: "/about" },
  { title: "Five checks before you leave a building empty", date: "4 Nov 2026", img: "/images/blog/post-3.jpg", href: "/about" },
];

export const clients = [1, 2, 3, 4, 5, 6].map((i) => `/images/clients/client-${i}.png`);
