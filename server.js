const express = require('express');
const fs = require('fs').promises;
const path = require('path');

const app = express();
app.use(express.json());
const filepath = path.join(__dirname, 'users.json');

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server is running smoothly on port ${PORT}`);
});

async function readUsers() {
    try {
        const data = await fs.readFile(filepath, 'utf8');
        return JSON.parse(data);
    } catch (error) {
        console.error('Error reading users file:', error);
        return [];
    }
}
async function writeUsers(users) {
    await fs.writeFile(filepath, JSON.stringify(users, null, 2));}



    // Q1

   app.post('/user',async (req,res) => {
    const {name,age,email} = req.body;
    const users = await readUsers();
     const emailExists = users.some(u => u.email === email);
    if (emailExists) {
        return res.status(400).json({ message: "Email already exists." });
    }
      const newId = users.length > 0 ? Math.max(...users.map(u => u.id)) + 1 : 1;

    const newUser = { id: newId, name, age: Number(age), email };
    users.push(newUser);
     await writeUsers(users);
    res.status(201).json({ message: "User added successfully." });

   } );
//    Q2
app.patch('/user/:id', async (req, res) => {
const id =Number(req.params.id);
const { name, age, email } = req.body;
const users = await readUsers();
const userIndex = users.findIndex(u=> u.id === id);
if (userIndex === -1) {
    return res.status(404).json({ message: "user not found" });

}
 if(name !== undefined) users[userIndex].name = name;
 if(age !== undefined) users[userIndex].age = Number(age);
 if(email !== undefined) users[userIndex].email = email;
await writeUsers(users);
res.json({ message: "User updated successfully." });
});


//Q3

app.delete('/user/:id',async (req,res) => {
    const id = Number(req.params.id);
    const users = await readUsers();

    const userIndex = users.findIndex(u => u.id === id);
    if (userIndex === -1) {
        return res.sendStatus(404).json({ message: "User not found." });
    }
    users.splice(userIndex,1);
    await writeUsers(users);
    res.json({ message: "user deleted successfully"});

});

// q4

app.get('/user/getByName',async (req,res) => {
    const { name } = req.query;
    const users = await readUsers();
    const filteredUsers = users.filter(u => u.name.toLowerCase() === name.toLowerCase());
    res.json(filteredUsers);
});

//q5
app.get('/user',async(req,res) => {
    const users = await readUsers();
    res.json(users);

});

// q6
app.get('/user/filter',async (req,res) => {
    const minAge = Number(req.query.minAge);
    const users = await readUsers();
    const filteredUsers = users.filter(u => u.age >= minAge);
    res.json(filteredUsers);
});

// q7

app.get('/user/:id',async (req,res) => {
    const id =Number(req.params.id);
    const users = await readUsers();
    const user = users.find(u => u.id === id);
    if (!user) {
        return res.status(404).json({ message: "User not found"});
    }
    res.json(user);
});
