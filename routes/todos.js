const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware');
const {
createTodo,
getTodos,
updateTodoStatus,
deleteTodo,
} = require('../controllers/todoController');


router.use(auth);


router.post('/', createTodo);
router.get('/', getTodos);
router.patch('/:id', updateTodoStatus);
router.delete('/:id', deleteTodo);


module.exports = router;