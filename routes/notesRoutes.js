const express = require('express');
const notesRoutes = express.Router();
const authenticate = require('../middlewares/authenticate');
const { createNote, readNote, listAllNotes, deleteGivenNote } = require('../controllers/notesController');

notesRoutes.post('/create-note', authenticate, createNote);

notesRoutes.get('/list-notes', authenticate, listAllNotes);

notesRoutes.get('/read-note/:name', authenticate, readNote);

notesRoutes.put('/update-note/:name', authenticate,createNote);

notesRoutes.delete('/delete-note/:name', authenticate, deleteGivenNote);

module.exports = notesRoutes;