// const express = require("express");
// const userrouter = require("./routes/users.route");
// const app = express();
// const port = 3000;
// app.use(express.urlencoded({extended: true}));
// app.use(userrouter);
// const users = [
//     {
//         name: "akter hossain",
//         age: 33,
//     },
//     {
//         name: "abir hossain",
//         age: 33,
//     },
// ];
// const htmlForm = `
//     <form action="/users" method="post">
//             <input type="text" name="name" id="name" placeholder="enter your name" />
//             <input type="text" name="name" id="name" placeholder="enter your name" />
//             <button type="submit">save user</button>
//         </form>
// `;
// app.get("/users", (req, res) => {
//     res.send(htmlForm);
// });

// // app.post("/users", (req, res) => {
// //     const name = req.body.name;
// //     const age = Number(req.body.age);
// //     const user = {
// //         name,
// //         age,
// //     };
// //     users.push(user);
// //     res.status(201).json({
// //         success: true,
// //         users,
// //     });
// // });

// app.use((req, res) => {
//     res.status(404).json({
//         message: "this not valid a number",
//     });
// });
// app.listen(port, () => {
//     console.log(`server is running on port http://localhost:${port}`);
// });
//////////////////////////////
// const express = require("express");
// const app = express();
// const port = 3000;
// app.use(express.urlencoded({extended: true}));
// const htmlForm = `

//      <form action="/users" method="post">
//             <input type="text" name="name" placeholder="enter your name" />
//             <input type="number" name="age" placeholder="enter your name" />

//             <button type="submit">save user</button>
//         </form>

// `;
// const users = [
//     {
//         name: "akter hossain",
//         age: 22,
//     },
//     {
//         name: "jamal hossain",
//         age: 33,
//     },
// ];
// app.get("/", (req, res) => {
//     res.send(htmlForm);
// });
// app.post("/users", (req, res) => {
//     const name = req.body.name;
//     const age = Number(req.body.age);
//     const user = {
//         name,
//         age,
//     };
//     users.push(user);
//     res.status(201).json({
//         success: true,
//         users,
//     });
// });
// app.use((req, res, next) => {
//     res.status(404).json({
//         message: "resourse not found",
//     });
// });
// app.listen(port, () => {
//     console.log(`Example app listening on port http://localhost:${port}`);
// });
// const express = require("express");

// const userRouter = require("./routes/users.route");
// const productRouter = require("./routes/products.route");

// const app = express();
// const PORT = 3000;

// app.use(express.urlencoded({extended: true}));
// app.use(userRouter);
// app.use(productRouter);

// app.use((req, res, next) => {
//     res.status(404).json({
//         message: "resource not found",
//     });
// });

// app.listen(PORT, () => {
//     console.log(`server is running http://localhost:${PORT}`);
// });
