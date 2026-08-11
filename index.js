const path = require("node:path");
const fs = require("node:fs");
const EventEmitter = require("node:events");
const event = new EventEmitter();
const os = require("os");
const zlib = require("zlib");
const { pipeline } = require("stream");

// Part 1: Node.js Core Modules
// 1
// console.log({ File: __filename, Dir: __dirname });

// 2
// function getFileName(filePath) {
//     return path.basename(filePath);
// }
// console.log(getFileName("/user/files/report.pdf"));

// 3
// function buildPath({ dir, name, ext }) {
//     return path.format({ dir, name, ext });
// }
// console.log(buildPath({ dir: "/folder", name: "app", ext: ".js" }));

// 4
// function getExtension(filePath) {
//     return path.extname(filePath);
// }
// console.log(getExtension("/docs/readme.md"));

// 5
// function parseFile(filePath) {
//     const result = path.parse(filePath);
//     return {
//         Name: result.name,
//         Ext: result.ext
//     };
// }
// console.log(parseFile("/home/app/main.js"));

// 6
// function checkAbsolute(filePath) {
//     return path.isAbsolute(filePath);
// }
// console.log(checkAbsolute("/home/user/file.txt"));

// 7
// console.log(path.join("src", "components", "App.js"));

// 8
// console.log(path.resolve("./index.js"));

// 9
// console.log(path.join("/folder1", "folder2/file.txt"));

// 10
// fs.unlink("./file.txt", (err) => {
//     if (err) {
//         console.log(err);
//         return;
//     }
//     console.log("The file is deleted.");
// });

// 11
// function createFolder(folderName) {
//     try {
//         fs.mkdirSync(folderName);
//         console.log("Success");
//     } catch (error) {
//         console.log(error.message);
//     }
// }
// createFolder("MyFolder");

// 12
// event.on("start", () => {
//     console.log("Welcome event triggered!");
// });
// event.emit("start");

// 13
// event.on("login", (username) => {
//     console.log(`User logged in: ${username}`);
// });
// event.emit("login", "Ahmed");

// 14
// const data = fs.readFileSync("./notes.txt", "utf8");
// console.log(data);

// 15
// fs.writeFile("./async.txt", "Async save", (err) => {
//     if (err) {
//         console.log(err);
//         return;
//     }
//     console.log("File saved successfully.");
// });

// 16
// console.log(fs.existsSync("./notes.txt"));

// 17
// console.log({Platform: os.platform(),Arch: os.arch()});

// 18
// const stream = fs.createReadStream("./notes.txt", "utf8");
// stream.on("data", (chunk) => {
//     console.log(chunk);
// });

// 19
// const readStream = fs.createReadStream("./notes.txt");
// const writeStream = fs.createWriteStream("./dest.txt");
// readStream.pipe(writeStream);
// console.log("File copied using streams");

// 20
// pipeline(
//     fs.createReadStream("./notes.txt"),
//     zlib.createGzip(),
//     fs.createWriteStream("./notes.txt.gz"),
//     (err) => {
//         if (err) {
//             console.log(err);
//         } else {
//             console.log("File compressed successfully.");
//         }
//     }
// );

// ========================================================
// ========================================================
// ========================================================
// ========================================================

// Part2: Simple CRUD Operations Using HTTP
// const http = require("node:http");

// const PORT = 3000;

// let users = JSON.parse(fs.readFileSync("./users.json", "utf8"));

// const server = http.createServer((req, res) => {

//     if (req.url == "/" && req.method == "GET") {
//         res.write(JSON.stringify({ message: "Welcome to Assignment 2" }));
//         return res.end();
//     }

//     else if (req.url == "/user" && req.method == "GET") {
//         res.write(JSON.stringify({ message: "done", users }));
//         return res.end();
//     }

//     else if (req.url.startsWith("/user/") && req.method == "GET") {

//         const id = Number(req.url.split("/")[2]);

//         const user = users.find((user) => user.id == id);

//         if (!user) {
//             res.write(JSON.stringify({ message: "user not found" }));
//             return res.end();
//         }

//         res.write(JSON.stringify({ message: "done", user }));
//         return res.end();
//     }

//     else if (req.url == "/add-user" && req.method == "POST") {
//         let parseData = "";

//         req.on("data", (chunk) => {
//             parseData += chunk;
//         });

//         req.on("end", () => {

//             const newUser = JSON.parse(parseData);

//             const emailExist = users.find((user) => user.email == newUser.email);

//             if (emailExist) {
//                 res.write(JSON.stringify({ message: "email already exist" }));
//                 return res.end();
//             }

//             newUser.id = users.length + 1;

//             users.push(newUser);

//             fs.writeFileSync("./users.json", JSON.stringify(users, null, 2));

//             res.write(JSON.stringify({ message: "user added successfully", newUser }));
//             return res.end();
//         });
//     }

//     else if (req.url.startsWith("/update-user/") && req.method == "PATCH") {

//         const id = Number(req.url.split("/")[2]);

//         let parseData = "";

//         req.on("data", (chunk) => {
//             parseData += chunk;
//         });

//         req.on("end", () => {

//             const newData = JSON.parse(parseData);

//             const userIndex = users.findIndex((user) => user.id == id);

//             if (userIndex == -1) {
//                 res.write(JSON.stringify({ message: "user id not found" }));
//                 return res.end();
//             }

//             if (newData.name != undefined) {
//                 users[userIndex].name = newData.name;
//             }
//             if (newData.age != undefined) {
//                 users[userIndex].age = newData.age;
//             }
//             if (newData.email != undefined) {
//                 users[userIndex].email = newData.email;
//             }

//             fs.writeFileSync("./users.json", JSON.stringify(users, null, 2));

//             res.write(JSON.stringify({ message: "user updated successfully", user: users[userIndex] }));
//             return res.end();
//         });
//     }

//     else if (req.url.startsWith("/delete-user/") && req.method == "DELETE") {

//         const id = Number(req.url.split("/")[2]);

//         const userIndex = users.findIndex((user) => user.id == id);

//         if (userIndex == -1) {
//             res.write(JSON.stringify({ message: "user id not found" }));
//             return res.end();
//         }

//         users.splice(userIndex, 1);

//         fs.writeFileSync("./users.json", JSON.stringify(users, null, 2));

//         res.write(JSON.stringify({ message: "user deleted successfully" }));
//         return res.end();
//     }

//     else {
//         res.write(JSON.stringify({ message: "route not found" }));
//         return res.end();
//     }
// });

// server.listen(PORT, () => {
//     console.log(`server is running on http://localhost:${PORT}`);
// });
