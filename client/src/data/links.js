export const SITE_URL = import.meta.env.VITE_SITE_URL || 'https://awssbgju.org';

export const links = {
  meetup: 'https://www.meetup.com/aws-sbg-at-jahangirnagar-university/',
  emailAddress: 'awssbgju@gmail.com',
  email: 'mailto:awssbgju@gmail.com',
  linkedin: 'https://www.linkedin.com/company/awssbgju',
  facebook: 'https://www.facebook.com/AWSsbgJU',
  github: 'https://github.com/AWS-SBG-at-Jahangirnagar-University/',
  skillBuilder: 'https://skillbuilder.aws/',
  builderCenter: 'https://builder.aws.com/',
  aws: 'https://aws.amazon.com/',
};

export const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Events', to: '/events' },
  { label: 'Team', to: '/team' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

export const footerColumns = {
  explore: [
    { label: 'Events', to: '/events' },
    { label: 'Team', to: '/team' },
    { label: 'About', to: '/about' },
    { label: 'Contact', to: '/contact' },
    { label: 'Join Us', to: '/join' },
  ],
  connect: [
    { label: 'Meetup', href: links.meetup },
    { label: 'Email', href: links.email },
    { label: 'LinkedIn', href: links.linkedin },
    { label: 'Facebook', href: links.facebook },
    { label: 'GitHub', href: links.github },
  ],
  resources: [
    { label: 'AWS Skill Builder', href: links.skillBuilder },
    { label: 'AWS Builder Center', href: links.builderCenter },
    { label: 'AWS Official', href: links.aws },
    { label: 'GitHub Org', href: links.github },
  ],
  document: [{ label: 'Constitution', to: '/constitution' }],
};
