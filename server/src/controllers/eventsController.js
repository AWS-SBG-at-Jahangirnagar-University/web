import { seedEvents } from '../data/events.js';

export const getEvents = (req, res) => {
  const { status, category } = req.query;
  let items = [...seedEvents];

  if (status && ['upcoming', 'past'].includes(String(status).toLowerCase())) {
    const target = String(status).toLowerCase();
    items = items.filter((event) => event.status === target);
  }

  if (category && String(category).toLowerCase() !== 'all') {
    const target = String(category).toLowerCase();
    items = items.filter((event) =>
      event.categories.some((cat) => cat.toLowerCase() === target)
    );
  }

  return res.status(200).json({
    ok: true,
    events: items,
    total: items.length,
    source: 'seed',
  });
};
