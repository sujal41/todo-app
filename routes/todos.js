const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware');
const {
createTodo,
getTodos,
updateTodoTaskInfo,
deleteTodo,
} = require('../controllers/todoController');


router.use(auth);


router.post('/', createTodo);
router.get('/', getTodos);
router.patch('/:id', updateTodoTaskInfo);
router.delete('/:id', deleteTodo);


module.exports = router;