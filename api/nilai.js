// API endpoint untuk save nilai
import clientPromise from './mongodb.js';
import { ObjectId } from 'mongodb';

export default async function handler(req, res) {
  // Set CORS headers
  res.setHeader('Access-Control-Allow-Credentials', true);
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,POST,PUT,DELETE');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { subId, nilai, nilaiBy } = req.body;

    if (!subId || nilai == null) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    if (typeof nilai !== 'number' || nilai < 0 || nilai > 100) {
      return res.status(400).json({ error: 'Nilai must be number between 0-100' });
    }

    const client = await clientPromise;
    const db = client.db('tugasdb');
    const collection = db.collection('submissions');

    // Update submission dengan nilai
    const result = await collection.updateOne(
      { _id: new ObjectId(subId) },
      { 
        $set: { 
          nilai,
          nilaiBy: nilaiBy || 'Dosen',
          nilaiAt: new Date().toISOString()
        } 
      }
    );

    if (result.matchedCount === 0) {
      return res.status(404).json({ error: 'Submission not found' });
    }

    res.status(200).json({ success: true, nilai });
  } catch (error) {
    console.error('Error saving nilai:', error);
    res.status(500).json({ error: 'Internal server error', details: error.message });
  }
}
