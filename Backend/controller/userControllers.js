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