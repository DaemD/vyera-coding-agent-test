import hero1 from "@/public/images/hero-1.jpg";
import hero2 from "@/public/images/hero-2.jpg";
import hero3 from "@/public/images/hero-3.jpg";
import team1 from "@/public/images/team/team-1.jpg";
import team2 from "@/public/images/team/team-2.jpg";
import team3 from "@/public/images/team/team-3.jpg";
import team4 from "@/public/images/team/team-4.jpg";
import post1 from "@/public/images/blog/post-1.jpg";
import post2 from "@/public/images/blog/post-2.jpg";
import post3 from "@/public/images/blog/post-3.jpg";
import client1 from "@/public/images/clients/client-1.png";
import client2 from "@/public/images/clients/client-2.png";
import client3 from "@/public/images/clients/client-3.png";
import client4 from "@/public/images/clients/client-4.png";
import client5 from "@/public/images/clients/client-5.png";
import client6 from "@/public/images/clients/client-6.png";
import service1 from "@/public/services/service-1.jpg";
import service2 from "@/public/services/service-2.jpg";
import service3 from "@/public/services/service-3.jpg";

export const slides = [
  { img: hero1, title: "Security you can count on, day and night", text: "SIA-licensed officers for offices, retail and construction sites across London." },
  { img: hero2, title: "Mobile patrols that keep sites safe", text: "Marked vehicles, random visits and a report after every patrol." },
  { img: hero3, title: "Key holding and alarm response", text: "We hold your keys and attend alarms within 30 minutes, any time." },
];

export const services = [
  { name: "Manned guarding", text: "Trained officers on site, from a single night shift to round-the-clock cover.", img: service1, href: "/security-guarding" },
  { name: "Mobile patrols", text: "Random patrol visits with photo reports sent to you the same night.", img: service2, href: "/security-guarding" },
  { name: "Key holding", text: "Your keys held safely and alarms answered within 30 minutes.", img: service3, href: "/security-guarding" },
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
  { name: "Sarah Okafor", role: "Managing director", img: team1 },
  { name: "James Patel", role: "Operations manager", img: team2 },
  { name: "Aisha Rahman", role: "Head of training", img: team3 },
  { name: "Tom Hughes", role: "Control room lead", img: team4 },
];

export const posts = [
  { title: "How to choose a security company for your office", date: "2 Dec 2026", img: post1, href: "/about" },
  { title: "What SIA licensing means for your site", date: "18 Nov 2026", img: post2, href: "/about" },
  { title: "Five checks before you leave a building empty", date: "4 Nov 2026", img: post3, href: "/about" },
];

export const clients = [client1, client2, client3, client4, client5, client6];
