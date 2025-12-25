// src/pages/VegMonthlyPackages.jsx
import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import vegPackages from "../data/VegPackages";
import SubscriptionOptions from "../components/SubscriptionOptions";
import { useNavigate } from "react-router-dom";
import "../App.css";

const weekdays = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

function VegMonthlyPackages({ year = 2025, monthIndex = 9 }) {
   const navigate = useNavigate();              //
  // Flatten all week packages into a single array
  const allDays = vegPackages.flatMap(week => week.days);

  // Generate month days with correct packages
  const generateMonthDays = (year, monthIndex) => {
    const totalDays = new Date(year, monthIndex + 1, 0).getDate();
    const startDate = new Date(year, monthIndex, 1);
    const firstWeekdayIndex = startDate.getDay(); // 0=Sunday .. 6=Saturday
    const offset = (firstWeekdayIndex + 6) % 7; // aligns Monday=0, Sunday=6

    return Array.from({ length: totalDays }, (_, i) => {
      const dayIndex = (i + offset) % allDays.length; // rotate packages sequentially
      const packageDay = allDays[dayIndex];

      const currentDate = new Date(year, monthIndex, i + 1);
      const weekdayName = weekdays[currentDate.getDay()];
      const monthName = currentDate.toLocaleString("default", { month: "short" });

      return {
        dayNumber: i + 1,
        weekdayName,
        monthName,
        breakfast: packageDay.breakfast,
        lunchDinner: packageDay.lunchDinner,
      };
    });
  };

  // Generate current month
  const monthDays = generateMonthDays(year, monthIndex);

  // Split into weeks for rendering (7 days per week)
  const weeks = [];
  for (let i = 0; i < monthDays.length; i += 7) {
    weeks.push(monthDays.slice(i, i + 7));
  }
  // ✅ Handle subscription button clicks
  const { addToCart } = useContext(CartContext);
const handleAddToCart = (plan, type) => {
    const item = {
        id: `${plan.name}-${type}`,
        name: `${plan.name} (${type})`,
        price: plan.price || 0,
        packageCategory: "Veg",
         };
    addToCart(item);
     navigate("/cart");
};   
    return (
    <div className="nv-container">
      <div className="nv-header">
      <h1 className="nv-title">🥗 Veg Subscription</h1>
      <SubscriptionOptions packageType="Veg" onAddToCart={handleAddToCart} /></div>

      <h2 className="nv-month-title">{monthDays[0].monthName} {year}</h2>

      {weeks.map((weekDays, wIndex) => (
        <div key={wIndex} className="nv-week">
          <h3 className="nv-week-title">{`Week ${wIndex + 1}`}</h3>
          <div className="nv-week-grid">
            {weekDays.map((day, dIndex) => (
              <div key={dIndex} className="nv-day-card">
                <div className="nv-day-header">
                  {`${day.monthName} ${day.dayNumber}, ${day.weekdayName}`}
                </div>

                <div className="nv-section">
                  <h4 className="nv-section-title">Breakfast</h4>
                  <img
                    src={day.breakfast.image}
                    alt={day.breakfast.name}
                    className="nv-image"
                  />
                  <p className="nv-description">{day.breakfast.name}</p>
                </div>

                <div className="nv-section">
                  <h4 className="nv-section-title">Lunch & Dinner</h4>
                  <img
                    src={day.lunchDinner.image}
                    alt={day.lunchDinner.name}
                    className="nv-image"
                  />
                  <p className="nv-description">{day.lunchDinner.name}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export default VegMonthlyPackages;
