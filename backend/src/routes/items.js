const express = require('express');
const { readItems, writeItems } = require('../utils/dataStore');
const router = express.Router();

const DEFAULT_PAGE = 1;
const DEFAULT_LIMIT = 20;
const MAX_LIMIT = 100;

function parsePositiveInt(value, defaultValue, max) {
  const parsed = parseInt(value, 10);
  if (!Number.isFinite(parsed) || parsed < 1) return defaultValue;
  if (max !== undefined) return Math.min(parsed, max);
  return parsed;
}

router.get('/', async (req, res, next) => {
  try {
    const data = await readItems();
    const { q } = req.query;
    let results = data;

    if (q) {
      results = results.filter((item) =>
        item.name.toLowerCase().includes(q.toLowerCase())
      );
    }

    const total = results.length;
    const page = parsePositiveInt(req.query.page, DEFAULT_PAGE);
    const limit = parsePositiveInt(req.query.limit, DEFAULT_LIMIT, MAX_LIMIT);
    const start = (page - 1) * limit;
    const items = results.slice(start, start + limit);
    const hasMore = page * limit < total;

    res.json({ items, total, page, limit, hasMore });
  } catch (err) {
    next(err);
  }
});

router.get('/:id', async (req, res, next) => {
  try {
    const data = await readItems();
    const item = data.find((i) => i.id === parseInt(req.params.id, 10));
    if (!item) {
      const err = new Error('Item not found');
      err.status = 404;
      throw err;
    }
    res.json(item);
  } catch (err) {
    next(err);
  }
});

router.post('/', async (req, res, next) => {
  try {
    const item = req.body;
    const data = await readItems();
    item.id = Date.now();
    data.push(item);
    await writeItems(data);
    res.status(201).json(item);
  } catch (err) {
    next(err);
  }
});

module.exports = router;
