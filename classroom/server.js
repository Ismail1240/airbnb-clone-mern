const express = require("express");
const app = express();
const users = require("./routes/users");
const posts = require("./routes/post");
// const cookieParser = require("cookie-parser");
const session = require("express-session");
const flash = require("connect-flash");
const path = require("path");

app.set("view engine", "ejs"); // Ejs
app.set("views", path.join(__dirname, "views"));

const sessionOptions = {
  secret: "mysupersecretstring",
  resave: false,
  saveUninitialized: true,
};

app.use(session(sessionOptions));
app.use(flash());

// this is amiddleware to avoid to make code bulky in /hello
app.use((req, res, next) => {
  res.locals.successMsg = req.flash("sucess");
  res.locals.errorMsg = req.flash("error");
  next();
});

app.get("/register", (req, res) => {
  let { name = "anonymous" } = req.query;
  req.session.name = name;
  // console.log(req.session.name);
  // res.send(name);
  if (name == "anonymous") {
    req.flash("error", "user not registered");
  } else {
    req.flash("success", "user registered sucessfully!");
  }
  res.redirect("/hello");
});

app.get("/hello", (req, res) => {
  // console.log(req.flash("sucess"));
  // res.send(`hello,${req.session.name}`);

  res.render("page.ejs", {
    name: req.session.name,
  });
});

// app.get("/reqcount", (req, res) => {
//   if (req.session.count) {
//     req.session.count++;
//   } else req.session.count = 1;
//   res.send(`You sent a request ${req.session.count} times`);
// });

// app.get("/test", (req, res) => {
//   res.send("test sucessfull!");
// });

app.listen(3000, () => {
  console.log("server is listening to port 3000.");
});

/**
app.use(cookieParser("secretcode"));

app.get("/getsignedcookie", (req, res) => {
  res.cookie("made-in", "India", { signed: true });
  res.send("signed cookie sent");
});

app.get("/verify", (req, res) => {
  console.log(req.signedCookies);
  res.send("verified");
});

app.get("/getcookies", (req, res) => {
  res.cookie("greet", "hello");
  res.cookie("madeIn", "India");
  res.send("sent you some cookies!");
});

app.get("/greet", (req, res) => {
  let { name = "anonymous" } = req.cookies;
  res.send(`Hii ${name}`);
});
app.get("/", (req, res) => {
  // console.dir(req.cookies);
  res.send("Hi, I am root");
});

app.use("/users", users);
app.use("/posts", posts);
 */
