const express = require('express');
const { readItems, getItemsStat, onItemsChanged } = require('../utils/dataStore');
const { mean } = require('../utils/stats');
const router = express.Router();

let cache = {
  stats: null,
  mtimeMs: null,
};

onItemsChanged(() => {
  cache = {
    stats: null,
    mtimeMs: null,
  };
});

async function computeStats() {
  const items = await readItems();
  return {
    total: items.length,
    averagePrice: items.length ? mean(items.map((item) => item.price)) : 0,
  };
}

router.get('/', async (req, res, next) => {
  try {
    let currentMtimeMs = null;

    try {
      const fileStat = await getItemsStat();
      currentMtimeMs = fileStat.mtimeMs;
    } catch (statErr) {
      if (cache.stats) {
        return res.json(cache.stats);
      }
      return next(statErr);
    }

    if (cache.stats && cache.mtimeMs === currentMtimeMs) {
      return res.json(cache.stats);
    }

    const freshStats = await computeStats();
    cache = {
      stats: freshStats,
      mtimeMs: currentMtimeMs,
    };

    res.json(freshStats);
  } catch (err) {
    if (cache.stats) {
      return res.json(cache.stats);
    }
    next(err);
  }
});

module.exports = router;
