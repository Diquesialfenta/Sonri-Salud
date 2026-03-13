import { NavItem, ScheduleItem } from './types';

export const COLORS = {
  primary: '#00B5B5', // Vibrant teal
  secondary: '#1a1a3a', // Deep navy blue
  accent: '#00C2CB',
  card1: '#00B5B5', // Main Teal
  card2: '#00A4AC', // Slightly Darker
  card3: '#00939A', // Deepest Teal
};

export const NAV_ITEMS: NavItem[] = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Nosotros', href: '#nosotros' },
  { label: 'Especialidades', href: '#especialidades' },
  { label: 'Tratamientos', href: '#tratamientos' },
  { label: 'Contáctanos', href: '#contactanos' },
];

export const SCHEDULE: ScheduleItem[] = [
  { day: 'Lun - Vie.', time: '08:00 - 20:00' },
  { day: 'Sábados', time: '08:00 - 13:00' },
  { day: 'Domingos', time: 'Cerrado' },
];

export const CONTACT_INFO = {
  phone: '959 922 066',
  email: 'sonrisalud.arequipa10@gmail.com',
  address1: 'Calle Misti 115/A - Yanahuara',
  address2: 'Av. Jorge Chavez 295 - Centro Comercial La Muela',
  address3: 'Coop Daniel Alcides Carrión B1- JLBYR',
};

// WhatsApp link with the specific number 959922066
export const WSP_LINK = `https://wa.me/51959922066?text=Hola%20SonriSalud%20Cl%C3%ADnica%2C%20me%20gustar%C3%ADa%20solicitar%20m%C3%A1s%20informaci%C3%B3n%20o%20agendar%20una%20cita.`;
