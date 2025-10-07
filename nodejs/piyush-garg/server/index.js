const express = require('express');
const users = require("./MOCK_DATA.json");
const fs=require("fs")

const app = express();
const PORT = 8000;

// Middleware to parse JSON and URL-encoded bodies
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// ----- Routes -----

// Homepage: show users in HTML
app.get("/users", (req, res) => {
  const html = `
    <ul>
      ${users.map(user => `<li>${user.first_name} ${user.last_name}</li>`).join("")}
    </ul>
  `;
  res.send(html);
});

// REST API: Get all users
app.get("/api/users", (req, res) => {
  res.json(users);
});

// REST API: CRUD operations for a single user
app.route("/api/users/:id")
  // Get user by ID
  .get((req, res) => {
    const id = Number(req.params.id);
    const user = users.find(u => u.id === id);
    if (!user) return res.status(404).json({ error: "User not found" });
    res.json(user);
  })
  // Update user by ID
  .patch((req, res) => {
    const id = Number(req.params.id);
    const user = users.find(u => u.id === id);
    if (!user) return res.status(404).json({ error: "User not found" });
    
    Object.assign(user, req.body); // Update fields
    res.json({ status: "updated", user });
  })
  // Delete user by ID
  .delete((req, res) => {
    const id = Number(req.params.id);
    const index = users.findIndex(u => u.id === id);
    if (index === -1) return res.status(404).json({ error: "User not found" });

    users.splice(index, 1); // Remove user
    res.json({ status: "deleted", id });
  });

// Create new user
app.post("/api/users", (req, res) => {
  const body = req.body;
  users.push({...body, id: users.length+1});
  fs.writeFile("./MOCK_DATA.json", JSON.stringify(users), (err,data)=>{
    return res.json({status:"success", id:users.length});
  });
});

// Start server
app.listen(PORT, () => console.log(`Server started at PORT: ${PORT}`));
