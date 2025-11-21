const express = require('express');
const minionsRouter = express.Router();

const { createMeeting,
  getAllFromDatabase,
  getFromDatabaseById,
  addToDatabase,
  updateInstanceInDatabase,
  deleteFromDatabasebyId,
  deleteAllFromDatabase } = require('./../db');

minionsRouter.get('/', (req, res, next) => {
  const minions = getAllFromDatabase('minions');
  res.send(minions);
});

minionsRouter.post('/', (req, res, next) => {
  const newMinion = addToDatabase('minions', req.body);
  if (newMinion) {
    res.status(201).send(newMinion);
  } else {
    res.status(400).send();
  }
});

minionsRouter.get('/:minionId', (req, res, next) => {
  const minion = getFromDatabaseById('minions', req.params.minionId);
  if (minion) {
    res.send(minion);
  } else {
    res.status(404).send();
  }
});

minionsRouter.put('/:minionId', (req, res, next) => {
  const minion = getFromDatabaseById('minions', req.params.minionId);
  if (!minion) {
    res.status(404).send();
    return;
  }
  updateInstanceInDatabase('minions', req.body);
  res.send(req.body);
});

minionsRouter.delete('/:minionId', (req, res, next) => {
  const minion = deleteFromDatabasebyId('minions', req.params.minionId);
  if (minion) {
    res.status(204).send();
  } else {
    res.status(404).send();
  }
});


module.exports = minionsRouter;
