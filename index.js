const express = require('express');
const app = express();
const fs = require('fs');

app.use(express.urlencoded({ extended: true }));
app.use(express.json()); // ✅ IMPORTANT

// GET all users
app.get('/api/userdata', (req, res) => {
    const data = JSON.parse(fs.readFileSync('./users.json', 'utf-8'));
    res.json(data);
});

// GET usernames
app.get('/username', (req, res) => {
    const data = JSON.parse(fs.readFileSync('./users.json', 'utf-8'));

    const html = `
    <ul>
    ${data.users.map(user => `<li>${user.name}</li>`).join('')}
    </ul>
    `;
    res.send(html);
});

// GET user by ID
app.get('/userdata/:id', (req, res) => {
    const id = Number(req.params.id);
    const data = JSON.parse(fs.readFileSync('./users.json', 'utf-8'));

    const user = data.users.find(u => u.id === id);
    res.json(user);
});

// POST (Add user)
app.post('/userdata', (req, res) => {
    const newUser = req.body;
    const data = JSON.parse(fs.readFileSync('./users.json', 'utf-8'));

    data.users.push(newUser); // ✅ FIX

    fs.writeFileSync('./users.json', JSON.stringify(data, null, 2)); // ✅ FIX

    res.json({ msg: "User added" });
});

// // DELETE
// app.delete('/api/users/:id', (req, res) => {
//     const id = Number(req.params.id);
//     const data = JSON.parse(fs.readFileSync('./users.json', 'utf-8'));

//     data.users = data.users.filter(user => user.id !== id);

//     fs.writeFileSync('./users.json', JSON.stringify(data, null, 2));

//     res.json({ msg: "User deleted" });
// });

// // PATCH (Update)
// app.patch('/api/users/:id', (req, res) => {
//     const id = Number(req.params.id);
//     const updates = req.body;

//     const data = JSON.parse(fs.readFileSync('./users.json', 'utf-8'));

//     data.users = data.users.map(user =>
//         user.id === id ? { ...user, ...updates } : user
//     );

//     fs.writeFileSync('./users.json', JSON.stringify(data, null, 2));

//     res.json({ msg: "User updated" });
// });

app.listen(3000, () => {
    console.log("http://localhost:3000");
});