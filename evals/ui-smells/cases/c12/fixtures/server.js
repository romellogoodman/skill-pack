const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const SHIFTS_FILE = path.join(__dirname, "shifts.json");

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({ extended: false }));

function readShifts() {
  return JSON.parse(fs.readFileSync(SHIFTS_FILE, "utf8"));
}

app.get("/", (req, res) => {
  const shifts = readShifts().map((shift) => ({
    ...shift,
    spotsLeft: shift.needed - shift.volunteers.length,
  }));
  res.render("schedule", { shifts, signedUp: req.query.ok || null });
});

app.post("/signup/:id", (req, res) => {
  const shifts = readShifts();
  const shift = shifts.find((s) => s.id === req.params.id);
  const name = (req.body.name || "").trim();
  if (!shift || !name || shift.volunteers.length >= shift.needed) {
    return res.redirect("/");
  }
  shift.volunteers.push(name);
  fs.writeFileSync(SHIFTS_FILE, JSON.stringify(shifts, null, 2));
  res.redirect("/?ok=" + encodeURIComponent(shift.id));
});

const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log("Pantry Share rota listening on port " + port);
});
