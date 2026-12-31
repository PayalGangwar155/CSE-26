# Experiment 7: MongoDB setup
1. Install MongoDB Community Server (and mongosh), or create a free MongoDB Atlas cluster.
2. Run: `npm install` then `npm start`

For Atlas (PowerShell): `$env:MONGO_URI="your-connection-string"; npm start`

Same thing in mongosh:

    use studentDB
    db.createCollection("students")
    show collections
