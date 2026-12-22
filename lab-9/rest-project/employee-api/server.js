const router = require('express').Router();
const { randomUUID } = require('node:crypto');
const { employees } = require('./db.json');

router.get('/', (req, res) => res.json(employees));
router.post('/', (req, res) => {
  const employee = { ...req.body, id: randomUUID() };
  employees.push(employee);
  res.status(201).json(employee);
});

router.put('/:id', (req, res) => {
  const employee = employees.find(item => String(item.id) === req.params.id);
  if (!employee) return res.sendStatus(404);
  Object.assign(employee, req.body, { id: employee.id });
  res.json(employee);
});

router.delete('/:id', (req, res) => {
  const index = employees.findIndex(item => String(item.id) === req.params.id);
  if (index < 0) return res.sendStatus(404);
  employees.splice(index, 1);
  res.sendStatus(204);
});

module.exports = router;
