const express = require('express');
const router = express.Router();
const { getDB } = require('../config/db');
const { ObjectId } = require('mongodb');

router.post('/', async (req, res) => {
  try {
    const db = getDB();
    const result = await db.collection('users').insertOne(req.body);
    res.json({ _id: result.insertedId, ...req.body });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.get('/', async (req, res) => {
  try {
    const db = getDB();
    const { search, sort } = req.query;
    let query = {};
    if (search) query = { name: new RegExp(search, 'i') };
    let cursor = db.collection('users').find(query);
    if (sort) cursor = cursor.sort({ name: sort === 'asc' ? 1 : -1 });
    const users = await cursor.toArray();
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const db = getDB();
    const user = await db.collection('users').findOne({ _id: new ObjectId(req.params.id) });
    if (!user) return res.status(404).json({ error: 'User not found' });
    res.json(user);
  } catch {
    res.status(400).json({ error: 'Invalid ID' });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const db = getDB();
    const result = await db.collection('users').findOneAndUpdate(
      { _id: new ObjectId(req.params.id) },
      { $set: req.body },
      { returnDocument: 'after' }
    );
    if (!result.value) return res.status(404).json({ error: 'User not found' });
    res.json(result.value);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const db = getDB();
    const result = await db.collection('users').deleteOne({ _id: new ObjectId(req.params.id) });
    if (result.deletedCount === 0) return res.status(404).json({ error: 'User not found' });
    res.json({ message: 'User deleted' });
  } catch {
    res.status(400).json({ error: 'Invalid ID' });
  }
});

module.exports = router;
