import { links } from './links';

/**
 * Placeholder seed events used as fallback before /api/events responds
 * (or when running the static build without the Express server).
 * Replace with real AWS SBG JU events as they are scheduled.
 */
export const placeholderEvents = [
  {
    id: 'ju-cloud-foundations-2026',
    slug: 'ju-cloud-foundations-build-day',
    title: 'Cloud Foundations & First Deploy',
    summary:
      'Placeholder session: an introductory hands-on lab walking through AWS account hygiene, IAM basics, S3 static hosting, and deploying your first project.',
    date: '2027-01-16',
    displayMonth: 'JAN',
    displayDay: '16',
    time: '14:30 – 17:00 BST',
    location: 'CSE Seminar Room, Jahangirnagar University',
    status: 'upcoming',
    featured: true,
    categories: ['Workshops', 'Hands-on'],
    format: 'In-person lab',
    seats: '60 seats',
    rsvpUrl: links.meetup,
    tile: 6,
    isPlaceholder: true,
  },
  {
    id: 'ju-ai-builders-circle-2027',
    slug: 'serverless-ai-builders-circle',
    title: 'Serverless & AI Builders Circle',
    summary:
      'Placeholder session: a small-group architecture jam exploring Lambda, API Gateway, and practical AI workflows built by students on campus.',
    date: '2027-02-06',
    displayMonth: 'FEB',
    displayDay: '06',
    time: '15:00 – 17:30 BST',
    location: 'Central Library Auditorium, JU',
    status: 'upcoming',
    featured: false,
    categories: ['Workshops', 'Community'],
    format: 'Build session',
    seats: '45 seats',
    rsvpUrl: links.meetup,
    tile: 1,
    isPlaceholder: true,
  },
  {
    id: 'ju-community-orientation-2026',
    slug: 'aws-sbg-ju-orientation-meetup',
    title: 'Community Orientation & Cloud Roadmap',
    summary:
      'Placeholder past event: our kickoff meetup introducing AWS Student Builder Groups, Skill Builder learning paths, and how to ship together.',
    date: '2026-11-14',
    displayMonth: 'NOV',
    displayDay: '14',
    time: '15:00 – 16:45 BST',
    location: 'Wazed Miah Science Research Center, JU',
    status: 'past',
    featured: false,
    categories: ['Community'],
    format: 'Meetup',
    seats: 'Open entry',
    rsvpUrl: links.meetup,
    tile: 2,
    isPlaceholder: true,
  },
];
