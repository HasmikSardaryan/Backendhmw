import { nanoid } from 'nanoid';
import { read_file , write_file } from "../fileMethods/fileMethods.js"

export const get_users = async (req, res) => {
    try {
        const {status, data} =  await read_file('./db.json');
        if (status == 'fail') {
            return res.status(500).send('Server error');
        }
        const users = JSON.parse(data);
        res.render('home', {users});
    } catch {
        console.log('catch');
        return res.status(500).send('Server error');
    }
}

export const get_add_user = async (req, res) => {
    try {
        res.status(200).render('add');
    } catch {
        return res.status(401).send('Server error')
    }
    
}

export const post_add_user = async (req, res) => {
    try {
        const {status, data} = await read_file('./db.json');
        if (status == 'fail') {
            return res.status(500).send('Server error');
        }

        const users = JSON.parse(data);
        const {name, surname} = req.body;
        const id = nanoid();

        const newUser = {
            name: name,
            surname: surname,
            id: id
        }

        users.push(newUser);

        const result = await write_file('./db.json', JSON.stringify(users));
        if (result.status == 'fail') {
            return res.status(500).send('Server error');
        }
        res.redirect('/');
    } catch {
        return res.status(500).send('Server error');
    }
}

export const delete_user = async (req, res) => {
    try {
        const {status, data} = await read_file('./db.json');
        if (status == 'fail') {
            return res.status(500).send('Server error');
        }
        const id = req.params.id;
        const users = JSON.parse(data);
        
        const filteredUsers = users.filter((user) => user.id != id);

        const result = await write_file('./db.json', JSON.stringify(filteredUsers));
        if (result.status == 'fail') {
            return res.status(500).send('Server error');
        }
        res.redirect('/');
    } catch {
        return res.status(500).send('Server error');
    }
}

export const get_update_user = async (req, res) => {//
    try {
        const {status, data} = await read_file('./db.json');
        if (status == 'fail') {
            return res.status(500).send('Server error');
        }
        const users = JSON.parse(data);
        const id = req.params.id;

        const user = users.find((user) => user.id == id);
        res.status(200).render('update' , {user});
    } catch {
        return res.status(401).send('Server error');
    }
}

export const post_update_user = async (req, res) => {//
    try {
        const {status, data} = await read_file('./db.json');
        if (status == 'fail') {
            return res.status(500).send('Server error');
        }
        const id = req.params.id;
        const users = JSON.parse(data);
        const {name , surname} = req.body;
        
        for (let user of users) {
            if (user.id == id) {
                user.name = name;
                user.surname = surname;
                break;
            }
        }
        const result = await write_file('./db.json', JSON.stringify(users));
        if (result.status == 'fail') {
            return res.status(500).send('Server error');
        }
        res.status(200).redirect('/');
    } catch {
        return res.status(500).send('Server error');
    }
}