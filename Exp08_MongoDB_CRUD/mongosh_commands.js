use studentDB
db.students.insertMany([
  { name: "Aman", age: 19 }, { name: "Riya", age: 21 }, { name: "Karan", age: 22 },
  { name: "Neha", age: 20 }, { name: "Vikas", age: 23 }
])
db.students.find({ age: { $gt: 20 } })
db.students.updateOne({ name: "Aman" }, { $set: { age: 20 } })
db.students.deleteOne({ name: "Vikas" })
db.students.find()
