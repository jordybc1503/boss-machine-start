const ideasRouter = require('express').Router();
const { createMeeting,
  getAllFromDatabase,
  getFromDatabaseById,
  addToDatabase,
  updateInstanceInDatabase,
  deleteFromDatabasebyId,
  deleteAllFromDatabase } = require('./../db');

const checkMillionDollarIdea = require('./../checkMillionDollarIdea');


ideasRouter.get('/', (req, res, next) => {
  const ideas = getAllFromDatabase('ideas');
  if (ideas === null) {
    res.status(500).send();
    return;
  }
  res.send(ideas);
});

ideasRouter.post('/', checkMillionDollarIdea, (req, res, next) => {
  const newIdea = addToDatabase('ideas', req.body);
  if (newIdea) {
    res.status(201).send(newIdea);
  } else {
    res.status(400).send();
  }
});

ideasRouter.get('/:ideaId', (req, res, next) => {
  const idea = getFromDatabaseById('ideas', req.params.ideaId);
  if (idea) {
    res.send(idea);
  } else {
    res.status(404).send();
  }
});

ideasRouter.put('/:ideaId', (req, res, next) =>{

  const idea = getFromDatabaseById('ideas', req.params.ideaId);
  if (!idea) {
    res.status(404).send();
    return;
  }
  updateInstanceInDatabase('ideas', req.body);
  res.send(req.body);
});

ideasRouter.delete('/:ideaId', (req, res, next) => {
  const idea = deleteFromDatabasebyId('ideas', req.params.ideaId);
  if (idea) {
    res.status(204).send();
  } else {
    res.status(404).send();
  }
});

module.exports = ideasRouter;
