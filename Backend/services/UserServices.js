import express from "express";
import {pool} from "../services/config.js";

export async function getUsers(req,res) {
    try{
        const gUsers = await pool.request().query("SELECT * FROM dbo.Users");
        await res.json(gUsers.recordset);
    }
    catch(err){
        console.log("Error Fetching users: ", err)
    }
}

export async function CreateUser(req, res) {
    const { firstname, lastname, age, contactno, email } = req.body;

    if (!firstname || !lastname || !age || !contactno || !email) {
        return res.status(400).json({ message: "All fields must be filled." });
    }

    try {
        const result = await pool.request()
            .input("firstname", firstname)
            .input("lastname", lastname)
            .input("age", age)
            .input("contactno", contactno)
            .input("email", email)
            .query(`
                INSERT INTO dbo.Users (firstname, lastname, age, contactno, email)
                OUTPUT INSERTED.id
                VALUES (@firstname, @lastname, @age, @contactno, @email)
            `);

        const newId = result.recordset[0].id;
        res.status(201).json({ 
            message: "User Created Successfully!", 
            id: newId 
        });
    } catch (err) {
        console.error("CreateUser error:", err);
        res.status(500).json({ message: "Server error", error: err.message });
    }
}



export async function UpdateUser(req, res) {
    const { id } = req.params; 
    const { firstname, lastname, age, contactno, email } = req.body;

    if (!id) {
        return res.status(400).json({ message: "Couldn't find ID" });
    }

    if (!firstname && !lastname && (age === undefined || age === null) && !contactno && !email) {
        return res.status(400).json({ message: "No fields to update provided" });
    }

    try {
        const request = pool.request().input("id", id);
        const fieldsToUpdate = [];

        if (firstname) { request.input("firstname", firstname); fieldsToUpdate.push("firstname=@firstname"); }
        if (lastname) { request.input("lastname", lastname); fieldsToUpdate.push("lastname=@lastname"); }
        if (age !== undefined && age !== null) { request.input("age", Number(age)); fieldsToUpdate.push("age=@age"); }
        if (contactno) { request.input("contactno", contactno); fieldsToUpdate.push("contactno=@contactno"); }
        if (email) { request.input("email", email); fieldsToUpdate.push("email=@email"); }

        const updateQuery = `UPDATE dbo.Users SET ${fieldsToUpdate.join(", ")} WHERE id=@id`;
        await request.query(updateQuery);

        res.status(200).json({ message: `User with ID ${id} updated successfully!` });
    } catch(err) {
        console.error(err);
        res.status(500).json({ message: "Server Error" });
    }
}



export async function DeleteUser(req, res){
    const {id} = req.params;

    if (!id) {
        return res.status(400).json({message: "couldn't find ID"})
    }

    try {
        await pool.request().input("id" , id).query("DELETE FROM dbo.Users WHERE id=@id")
        return res.status(200).json({message: "User delete successfully!"});
    }catch(err){
        return res.status(500).json({message: "Server Error"})
    }
}