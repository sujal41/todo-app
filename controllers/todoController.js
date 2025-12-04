const Todo = require('../models/Todo');
const paginate = require('../utils/paginate');


exports.createTodo = async (req, res, next) => {
    try {
        const { title, description } = req.body;
        if (!title) return res.status(400).json({ message: 'title is required' });
        const todo = await Todo.create({ user: req.user._id, title, description });
        res.status(201).json(todo);
    } 
    catch (err) {
        next(err);
    }
};


exports.getTodos = async (req, res, next) => {
    try {
        const { page, limit, skip } = paginate(req);
        const [todos, total] = await Promise.all([
        Todo.find({ user: req.user._id }).sort('-createdAt').skip(skip).limit(limit),
        Todo.countDocuments({ user: req.user._id })
        ]);
        res.json({ meta: { total, page, limit }, data: todos });
    } 
    catch (err) {
        next(err);
    }
};


exports.updateTodoStatus = async (req, res, next) => {
    try {
        const { id } = req.params;
        const { status } = req.body;
        if (!['pending','completed'].includes(status)) return res.status(400).json({ message: 'Invalid status' });


        const todo = await Todo.findOneAndUpdate({ _id: id, user: req.user._id }, { status }, { new: true });
        if (!todo) return res.status(404).json({ message: 'Todo not found' });
        res.json(todo);
    } catch (err) {
        next(err);
    }
};


exports.deleteTodo = async (req, res, next) => {
    try {
        const { id } = req.params;
        const todo = await Todo.findOneAndDelete({ _id: id, user: req.user._id });
        if (!todo) return res.status(404).json({ message: 'Todo not found' });
        res.json({ message: 'Todo deleted' });
    } catch (err) {
        next(err);
    }
};