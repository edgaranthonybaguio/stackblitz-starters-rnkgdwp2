const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static(__dirname));

// Serve frontend
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

const PORT = process.env.PORT || 3000;

// SAMPLE DATA
let workers = [
  {
    id: 1,
    name: 'Juan Dela Cruz',
    role: 'Laborer',
    site: 'Site A',
    experience: 3,
    status: 'Active',
  },
  {
    id: 2,
    name: 'Maria Santos',
    role: 'Engineer',
    site: 'Site B',
    experience: 5,
    status: 'Active',
  },
];

// GET all workers
app.get('/workers', (req, res) => {
  res.json(workers);
});

// ADD worker
app.post('/workers', (req, res) => {
  const { name, role, site, experience, status } = req.body;

  if (!name || !role || !site || experience === undefined || !status) {
    return res.status(400).json({ message: 'Missing required fields' });
  }

  const newWorker = {
    id: workers.length ? workers[workers.length - 1].id + 1 : 1,
    name,
    role,
    site,
    experience: Number(experience),
    status,
  };

  workers.push(newWorker);

  res.status(201).json({
    message: 'Worker added successfully',
    worker: newWorker,
  });
});

// DELETE worker
app.delete('/workers/:id', (req, res) => {
  const index = workers.findIndex((w) => w.id == req.params.id);

  if (index === -1) {
    return res.status(404).json({ message: 'Worker not found' });
  }

  workers.splice(index, 1);
  res.json({ message: 'Deleted successfully' });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
