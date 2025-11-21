const meetingsRouter = require('express').Router();

const { createMeeting,
  getAllFromDatabase,
  getFromDatabaseById,
  addToDatabase,
  updateInstanceInDatabase,
  deleteFromDatabasebyId,
  deleteAllFromDatabase } = require('./../db');

meetingsRouter.get('/', (req, res, next) => {
  const meetings = getAllFromDatabase('meetings');
  res.send(meetings);
});


meetingsRouter.post('/', (req, res, next) => {
  const newMeeting = createMeeting();
  const addedMeeting = addToDatabase('meetings', newMeeting);
  if (addedMeeting) {
    res.status(201).send(addedMeeting);
  } else {
    res.status(400).send();
  }
});

meetingsRouter.get('/:meetingId', (req, res, next) => {
  const meeting = getFromDatabaseById('meetings', req.params.meetingId);
  if (meeting) {
    res.send(meeting);
  } else {
    res.status(404).send();
  }
});

meetingsRouter.put('/:meetingId', (req, res, next) => {
  const meeting = getFromDatabaseById('meetings', req.params.meetingId);
  if (!meeting) {
    res.status(404).send();
    return;
  }
  updateInstanceInDatabase('meetings', req.body);
  res.send(req.body);
});

meetingsRouter.delete('/:meetingId', (req, res, next) => {
  const meeting = deleteFromDatabasebyId('meetings', req.params.meetingId);
  if (meeting) {
    res.status(204).send();
  } else {
    res.status(404).send();
  }
});

meetingsRouter.delete('/', (req, res, next) => {
  const result = deleteAllFromDatabase('meetings');
  if (result === null) {
    res.status(500).send();
    return;
  } else {
    res.status(204).send();
  }
});

module.exports = meetingsRouter;
