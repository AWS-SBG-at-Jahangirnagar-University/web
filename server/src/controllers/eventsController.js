import { isDbConfigured } from '../config/env.js';
import { seedEvents } from '../data/events.js';
import { query } from '../db/pool.js';

function mapEventRow(row) {
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    summary: row.summary,
    status: row.status,
    statusLabel: row.status_label,
    featured: row.featured,
    isComingSoon: row.is_coming_soon,
    categories: Array.isArray(row.categories) ? row.categories : [],
    tile: row.tile,
  };
}

export const getEvents = async (req, res, next) => {
  try {
    const { status, category } = req.query;

    if (!isDbConfigured) {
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
    }

    const conditions = [];
    const params = [];

    if (status && ['upcoming', 'past'].includes(String(status).toLowerCase())) {
      params.push(String(status).toLowerCase());
      conditions.push(`status = $${params.length}`);
    }

    const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';
    const result = await query(
      `SELECT id, slug, title, summary, status, status_label, featured, is_coming_soon, categories, tile
       FROM events
       ${whereClause}
       ORDER BY featured DESC, created_at DESC`,
      params
    );

    let items = result.rows.map(mapEventRow);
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
      source: 'postgres',
    });
  } catch (error) {
    return next(error);
  }
};
