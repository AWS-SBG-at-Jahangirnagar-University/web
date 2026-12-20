/**
 * Current event list returned by GET /api/events.
 * Contains only the coming-soon announcement until confirmed events are added.
 */
export const comingSoonEvent = {
  id: 'intro-aws-cloud-fundamentals',
  slug: 'introduction-to-aws-and-cloud-fundamentals',
  title: 'Introduction to AWS and Cloud fundamentals.',
  summary:
    'An introductory session on AWS and cloud fundamentals at Jahangirnagar University. Details and registration will be announced soon.',
  status: 'upcoming',
  statusLabel: 'Coming Soon',
  featured: true,
  isComingSoon: true,
  categories: [],
  tile: 6,
};

export const seedEvents = [comingSoonEvent];
