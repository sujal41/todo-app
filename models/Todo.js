const mongoose = require('mongoose');


const TodoSchema = new mongoose.Schema({
user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
title: { type: String, required: true },
description: { type: String },
status: { type: String, enum: ['pending', 'completed'], default: 'pending' },
  files: [{ type: String }],
}, { timestamps: true });


module.exports = mongoose.model('Todo', TodoSchema);