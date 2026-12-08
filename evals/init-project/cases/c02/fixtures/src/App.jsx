import { useState } from "react";

const STARTER_PLANTS = [
  { id: 1, name: "Monstera", everyDays: 7, lastWatered: "2026-11-30" },
  { id: 2, name: "Basil", everyDays: 2, lastWatered: "2026-12-05" },
  { id: 3, name: "Snake plant", everyDays: 14, lastWatered: "2026-11-25" },
];

const DAY = 24 * 60 * 60 * 1000;

function daysUntilDue(plant, today) {
  const due = new Date(plant.lastWatered).getTime() + plant.everyDays * DAY;
  return Math.ceil((due - today.getTime()) / DAY);
}

function PlantCard({ plant, onWater }) {
  const days = daysUntilDue(plant, new Date());
  const overdue = days <= 0;

  return (
    <li className={`plant-card ${overdue ? "plant-card--overdue" : ""}`}>
      <div className="plant-card__body">
        <h2 className="plant-card__name">{plant.name}</h2>
        <p className="plant-card__status">
          {overdue ? "Needs water" : `Water in ${days} day${days === 1 ? "" : "s"}`}
        </p>
      </div>
      <button className="plant-card__action" onClick={() => onWater(plant.id)}>
        Watered
      </button>
    </li>
  );
}

export default function App() {
  const [plants, setPlants] = useState(STARTER_PLANTS);

  function water(id) {
    const today = new Date().toISOString().slice(0, 10);
    setPlants((all) => all.map((p) => (p.id === id ? { ...p, lastWatered: today } : p)));
  }

  return (
    <main className="app">
      <h1 className="app__title">Sprout</h1>
      <ul className="app__list">
        {plants.map((plant) => (
          <PlantCard key={plant.id} plant={plant} onWater={water} />
        ))}
      </ul>
    </main>
  );
}
