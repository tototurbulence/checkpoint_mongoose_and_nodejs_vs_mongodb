// server.js
// Main entry point for the Mongoose and MongoDB checkpoint
// This file sets up the connection to MongoDB and demonstrates all required operations.

require('dotenv').config();
const mongoose = require('mongoose');

// Connect to MongoDB Atlas using the URI from .env
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

const db = mongoose.connection;
db.on('error', console.error.bind(console, 'connection error:'));
db.once('open', function () {
  console.log('Connected to MongoDB');
});

// Define the Person schema
const personSchema = new mongoose.Schema({
  name: { type: String, required: true }, // Name is required
  age: Number,
  favoriteFoods: [String], // Array of strings
});

// Create the Person model
const Person = mongoose.model('Person', personSchema);

// --- Create and Save a Record of a Model ---
const createAndSavePerson = (done) => {
  // Create a new person instance
  const person = new Person({
    name: 'Alice',
    age: 25,
    favoriteFoods: ['pizza', 'pasta'],
  });
  // Save the person to the database
  person.save(function (err, data) {
    if (err) return done(err);
    done(null, data);
  });
};

// --- Create Many Records with Model.create() ---
const createManyPeople = (arrayOfPeople, done) => {
  Person.create(arrayOfPeople, function (err, people) {
    if (err) return done(err);
    done(null, people);
  });
};

// --- Use model.find() to Search Your Database ---
const findPeopleByName = (personName, done) => {
  Person.find({ name: personName }, function (err, people) {
    if (err) return done(err);
    done(null, people);
  });
};

// --- Use model.findOne() to Return a Single Matching Document ---
const findOneByFood = (food, done) => {
  Person.findOne({ favoriteFoods: food }, function (err, person) {
    if (err) return done(err);
    done(null, person);
  });
};

// --- Use model.findById() to Search By _id ---
const findPersonById = (personId, done) => {
  Person.findById(personId, function (err, person) {
    if (err) return done(err);
    done(null, person);
  });
};

// --- Classic Update: Find, Edit, then Save ---
const addFoodAndSave = (personId, done) => {
  Person.findById(personId, function (err, person) {
    if (err) return done(err);
    person.favoriteFoods.push('hamburger');
    person.save(function (err, updatedPerson) {
      if (err) return done(err);
      done(null, updatedPerson);
    });
  });
};

// --- New Update: findOneAndUpdate ---
const findAndUpdateAge = (personName, done) => {
  Person.findOneAndUpdate(
    { name: personName },
    { age: 20 },
    { new: true },
    function (err, updatedPerson) {
      if (err) return done(err);
      done(null, updatedPerson);
    }
  );
};

// --- Delete One Document Using findByIdAndRemove ---
const removeById = (personId, done) => {
  Person.findByIdAndRemove(personId, function (err, removedPerson) {
    if (err) return done(err);
    done(null, removedPerson);
  });
};

// --- Delete Many Documents with model.remove() ---
const removeManyPeople = (done) => {
  Person.remove({ name: 'Mary' }, function (err, result) {
    if (err) return done(err);
    done(null, result);
  });
};

// --- Chain Search Query Helpers ---
const queryChain = (done) => {
  Person.find({ favoriteFoods: 'burritos' })
    .sort('name')
    .limit(2)
    .select('-age') // Exclude age
    .exec(function (err, data) {
      if (err) return done(err);
      done(null, data);
    });
};

// Export functions for testing or further use
module.exports = {
  Person,
  createAndSavePerson,
  createManyPeople,
  findPeopleByName,
  findOneByFood,
  findPersonById,
  addFoodAndSave,
  findAndUpdateAge,
  removeById,
  removeManyPeople,
  queryChain,
};
