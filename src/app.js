const express = require('express');
const mongoose = require('mongoose'); // ✅ Import mongoose
const userModel = require('./db/models/user.model');

const app = express();
app.use(express.json());

// Create a note
app.post('/notes', async (req, res) => {
  const { title, content } = req.body;
  await userModel.create({ title, content });

  res.json({
    message: "Notes created successfully"
  });
});

// Get all notes
app.get('/notes', async (req, res) => {
  const notes = await userModel.find();
  res.json({
    message: "Notes fetched successfully",
    notes
  });
});

// Delete a note
app.delete('/notes/:id', async (req, res) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ message: "Invalid note ID" });
  }

  await userModel.findByIdAndDelete({
    _id:id
  });

  const notes = await userModel.find(); // ✅ Get updated list after delete
  res.json({
    message: "Notes deleted successfully",
    notes
  });
});

app.patch("/notes/:id",async(req,res)=>{
  const {id} = req.params
  const{title} = req.body


  await userModel.findByIdAndUpdate({_id:id},{
    title:title
  })

})

module.exports = app;
