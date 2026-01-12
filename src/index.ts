import {Client} from 'pg';
import "dotenv/config"

const client =new Client({
    connectionString:process.env.DATABASE_URL
});

async function connectToDatabase(){
    try {
        await client.connect();
        console.log("Database connected");

    } catch (error) {
        console.log("Failed to connect to database");
    }
}

// connectToDatabase();

async function createTable(){
    // await client.connect();
    const result=await client.query(`
        create table users (id serial primary key,
        username varchar(255) not null unique,
        name varchar(255),
        email varchar(255) not null unique,
        password varchar(255) not null,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP);
    `);
    await client.end();
    console.log(result);
}
// createTable();

async function insertToTable(username:string,name:string,email:string,password:string){
    try {
        const query="insert into users (username,name,email,password) values ($1,$2,$3,$4) returning *"
        const result=await client.query(query,[username,name,email,password]);
        console.log("User inserted:",result.rows[0]);
    } catch (error) {
        console.log("Error inserting user:",error);
    }
}

async function deleteUser(email:string){
    try {
        const query="delete from users where email=$1 returning *"
        const result=await client.query(query,[email]);
        console.log("User deleted:",result.rows[0]);
    } catch (error) {
        console.log("Error in deleting user:",error);
    }
}

async function getUser(){
    try {
        const query="select * from users"
        const result=await client.query(query);
        console.log("Users:",result.rows);
    } catch (error) {
        console.log("Error in getting users:",error);
    }
}

async function main(){
    try {
        await connectToDatabase();
        // await insertToTable("irohansh","Rohan","irohansh@gmail.com","edfasd");
        // await insertToTable("anil","Anil","anil@gmail.com","ddwaww")
        await deleteUser("rohan@gmail.com")
        // await getUser()
    } catch (error) {
        console.error("Error connecting to database:", error);
    }finally{
        await client.end();
    }
}

main()