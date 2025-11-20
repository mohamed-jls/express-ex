import express from 'express'

const app = express()

app.use(express.json())
app.use(express.urlencoded({ extended: true }));

app.use(express.static('public'))
app.set('view engine' , 'ejs')
app.set('views', 'views')

let users = []

app.get('/users', (req, res)=>{
    res.json(users) 
})

app.post('/users', (req, res)=>{
    users.push({
        ...req.body,
        id: users.length == 0 ? 0 : users[users.length - 1].id + 1
    })
    res.json(users[users.length - 1])
})

app.delete('/users/:id', (req, res)=>{
    users = users.filter(u => u.id != req.params.id)
    res.send('user deleted')
})

app.use((req, res)=>{
    res.status(400).send('invalid path or methode')
})

app.listen(3001 , () => console.log('server is running on http://localhost:3001/'))