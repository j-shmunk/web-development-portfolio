import express from 'express';
import Creature from '../models/creature.js';

const router = express.Router();

const sortOptions = {
  name: { name: 1 },
  'name-desc': { name: -1 },
  rarity: { rarity: 1, name: 1 },
  newest: { createdAt: -1 },
};

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

// GET all creatures
router.get('/', async (req, res) => {
  const { search = '', rarity = '', habitat = '', sort = 'name' } = req.query;
  if ([search, rarity, habitat, sort].some((value) => typeof value !== 'string')) {
    return res.status(400).json({ message: 'Search and filter values must be text.' });
  }
  if (search.length > 100 || habitat.length > 100) {
    return res.status(400).json({ message: 'Search and habitat filters must be 100 characters or fewer.' });
  }
  if (rarity && !['common', 'uncommon', 'rare'].includes(rarity)) {
    return res.status(400).json({ message: 'Rarity filter is invalid.' });
  }
  if (!Object.prototype.hasOwnProperty.call(sortOptions, sort)) {
    return res.status(400).json({ message: 'Sort option is invalid.' });
  }

  const filters = {};
  if (search.trim()) {
    const searchPattern = new RegExp(escapeRegex(search.trim()), 'i');
    filters.$or = ['name', 'species', 'habitat', 'rarity', 'description'].map(
      (field) => ({ [field]: searchPattern }),
    );
  }
  if (rarity) {
    filters.rarity = rarity;
  }
  if (habitat.trim()) {
    filters.habitat = new RegExp(escapeRegex(habitat.trim()), 'i');
  }

  try {
    const creatures = await Creature.find(filters).sort(sortOptions[sort]);
    res.json(creatures);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET a single creature by ID
router.get('/:id', async (req, res) => {
  try {
    const creature = await Creature.findById(req.params.id);
    if (!creature) {
      return res.status(404).json({ message: 'Creature not found' });
    }
    res.json(creature);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST a new creature
router.post('/', async (req, res) => {
  const creature = new Creature({
    name: req.body.name,
    species: req.body.species,
    habitat: req.body.habitat,
    rarity: req.body.rarity,
    description: req.body.description,
  });

  try {
    const newCreature = await creature.save();
    res.status(201).json(newCreature);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// PUT (update) a creature by ID
router.put('/:id', async (req, res) => {
  try {
    const updatedCreature = await Creature.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!updatedCreature) {
      return res.status(404).json({ message: 'Creature not found' });
    }
    res.json(updatedCreature);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// DELETE a creature by ID
router.delete('/:id', async (req, res) => {
  try {
    const deletedCreature = await Creature.findByIdAndDelete(req.params.id);
    if (!deletedCreature) {
      return res.status(404).json({ message: 'Creature not found' });
    }
    res.json({ message: 'Creature deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;


