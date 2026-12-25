/* ==========================================================================
   ✏️ EDIT: all the content of the website is in this file.
   Images live in public/images and are written as 'images/file-name.jpg'.
   ========================================================================== */

export const profile = {
  name: 'ERIC NDAYISHIMIYE',
  role: 'a Web Developer and Designer', // read by screen readers
  typedWords: ['ERIC NDAYISHIMIYE', 'a Web Developer', 'a Web Designer'],
  intro:
    "I'm a Web Developer with extensive experience of over 1 year. My expertise is to create websites, web design, graphic design and much more...",
  // Photo with the background removed. For a normal photo in a frame,
  // use 'images/profile.jpg' and set photoFramed to true.
  photo: 'images/profile-cutout.webp',
  photoFramed: false,
  email: 'ericndayishimiye1938@gmail.com',
  phone: '+1 (520) 703-0643',
  location: 'Tucson, AZ',
  timeZone: 'America/Phoenix', // used by the live clock
  experience: '1+ Year',
  freelance: 'Available',
  cv: 'cv.pdf', // put your CV in the public folder, named cv.pdf
}

/* Contact form: FormSubmit (https://formsubmit.co) emails the messages to this address.
   After changing it, send yourself a message from the live site and click the
   confirmation link FormSubmit emails you. Messages only arrive after that. */
export const contactFormEmail = profile.email

export const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'service', label: 'Service' },
  { id: 'portfolio', label: 'Portfolio' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
]

export const about = {
  title: 'Turning Ideas Into Beautiful Websites',
  lead: "I'm a passionate web developer and designer who loves building websites that look great and are easy to use. For over a year I have been helping businesses and individuals turn their ideas into fast, modern and responsive websites.",
  text: "I enjoy every step of the process, from the first sketch and design to clean code and launch day. When I'm not coding, I'm learning new tools, exploring design trends and sharing what I learn.",
}

export const education = [
  { name: 'Software Development', place: 'High School Diploma', badge: 'Graduated 2022', icon: 'graduation' },
  { name: 'Cybersecurity', place: 'Pima Community College', badge: 'Currently studying', icon: 'shield', current: true },
]

export const stats = [
  { value: '1+', label: 'Year of Experience', icon: 'award' },
  { value: '80+', label: 'Projects Completed', icon: 'layers' },
  { value: '50+', label: 'Happy Clients', icon: 'smile' },
]

export const services = [
  {
    title: 'Web Development',
    icon: 'code',
    text: 'Fast, secure and responsive websites built with clean, modern code that is easy to grow and maintain.',
  },
  {
    title: 'Web Design',
    icon: 'layout',
    text: 'Beautiful, user-friendly layouts that reflect your brand and turn visitors into customers.',
  },
  {
    title: 'Graphic Design',
    icon: 'pen',
    text: 'Logos, banners, flyers and social media graphics that help your brand stand out.',
  },
  {
    title: 'Photography',
    icon: 'camera',
    text: 'Professional photos of people, events and products that tell your story and look great online.',
  },
  {
    title: 'Videography',
    icon: 'video',
    text: 'Eye-catching videos for events, promotions and social media, from filming to the final edit.',
  },
]

export const projectFilters = [
  { id: 'all', label: 'All' },
  { id: 'web', label: 'Web' },
  { id: 'graphic', label: 'Graphic' },
  { id: 'images', label: 'Images' },
  { id: 'videos', label: 'Videos' },
]

// category must match one of the filter ids above.
// Replace link '#' with the address of the project.
// newTab: true opens the link in a new tab (used here for full-size images).
export const projects = [
  {
    title: 'Business Landing Page',
    category: 'web',
    categoryLabel: 'Web Development',
    image: 'images/project-1.svg',
    alt: 'Business landing page design',
    link: '#',
  },
  {
    title: 'Tax Service Flyer',
    category: 'graphic',
    categoryLabel: 'Graphic Design',
    image: 'images/work-tax-flyer-thumb.jpg',
    alt: 'Flyer design for Tappen Tax Solutions LLC promoting professional tax services',
    imagePosition: 'center top',
    link: 'images/work-tax-flyer.jpg',
    newTab: true,
  },
  {
    title: 'Online Store',
    category: 'web',
    categoryLabel: 'Web Development',
    image: 'images/project-4.svg',
    alt: 'Online store website design',
    link: '#',
  },
  {
    title: 'Soccer Training',
    category: 'images',
    categoryLabel: 'Photography',
    image: 'images/work-soccer-thumb.jpg',
    alt: 'Two soccer balls and a pair of cleats on the grass, with players walking in the background',
    imagePosition: 'center 68%',
    link: 'images/work-soccer.jpg',
    newTab: true,
  },
]

export const skills = [
  { name: 'HTML & CSS', level: 95 },
  { name: 'JavaScript', level: 85 },
  { name: 'React', level: 80 },
  { name: 'WordPress', level: 75 },
  { name: 'Figma', level: 90 },
  { name: 'Photoshop', level: 80 },
]

// Shown as icons in the contact section and the footer.
export const socialLinks = [
  {
    name: 'Instagram',
    icon: 'instagram',
    url: 'https://www.instagram.com/r.u.g.a.j.u?avpt=MWg4OG16MXZ2bHRmZA%3D%3D&utm_source=qr',
  },
]
