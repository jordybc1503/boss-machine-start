const express = require('express');
const apiRouter = express.Router();

const minionsRouter = require('./routes/minions.route');
apiRouter.use('/minions', minionsRouter);

const ideasRouter = require('./routes/ideas.route');
apiRouter.use('/ideas', ideasRouter);

const meetingsRouter = require('./routes/meetings.route');
apiRouter.use('/meetings', meetingsRouter);


module.exports = apiRouter;
