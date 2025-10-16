const http = require("node:http");



const express = require("express");
const app = express();
const port = process.env.port || 3000;

const path = require("path");
const x = path.join(__dirname, "../public");
app.use(express.static(x));



app.set("view engine", "hbs");

const pathDirectory = path.join(__dirname, "../templet/views");
app.set("views", pathDirectory);

var hbs = require("hbs");
const pathPartials = path.join(__dirname, "../templet/views/partials");
hbs.registerPartials(pathPartials);

app.get("/", (req, res) => {
  res.render("index", {
    logo: "this is home page",
    title: "hbs",
    desc: "this is title for hbs",
    img1: "imges/f9b5a0b2928d4c153ed3d384c41d13d6.jpg",
  });
});

app.get("/about", (req, res) => {
  res.render("about", {
    logo: "this is about page",

    name: "amr waked",
    age: "22",
    city: "mansora",
    img1: "imges/d2a2363e203669d839d18d47614d264e.jpg",
     arr: [
      { name: "amr", phone: "01557223441" },
      { name: "waked", phone: "01557223441" },
      { name: "3mory", phone: "01557223441" },
      { name: "3mr", phone: "01557223441" },
    ],
  });
});

app.get("/users", (req, res) => {
  res.render("users", {
    logo: "this is users page",

    name: "Mohrez",
    age: "23",
    city: "cairo",
    img1: "imges/e54d2e8437895b870c30d7e987bfea80.jpg",
    arr: [
      { name: "khaled", phone: "01557223441" },
      { name: "Mohrez", phone: "01557223441" },
      { name: "momen", phone: "01557223441" },
      { name: "kaseem", phone: "01557223441" },
    ],
  });
});

app.get(/.*/ , (rec , res) =>{
  res.render("404" , {
    logo : "404",
    title : " page not found"
  })
})


app.listen(port, () => {
  console.log(`http://localhost ${port}`);
});
