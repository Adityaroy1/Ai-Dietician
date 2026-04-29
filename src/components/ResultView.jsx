import React from 'react';
import AiChat from './AiChat';

function getMealPlan(calories, goal, dietPref) {
  const b = Math.round(calories * 0.25);
  const l = Math.round(calories * 0.35);
  const s = Math.round(calories * 0.10);
  const d = Math.round(calories * 0.30);

  let breakfast, lunch, dinner, snack;

  if (dietPref === 'non-vegetarian') {
    breakfast = goal === 'loss' ? "Egg white omelet with spinach, mushrooms, and 1 slice whole wheat toast." : "Oatmeal with berries, whey protein scoop, and almonds.";
    lunch     = goal === 'gain' ? "Large portion of pasta with lean ground beef, tomato sauce, and cheese." : "Grilled chicken breast, quinoa bowl, and mixed roasted vegetables.";
    dinner    = goal === 'loss' ? "Mixed green salad with grilled turkey breast and olive oil dressing." : "Baked salmon with asparagus and half a sweet potato.";
    snack     = "Protein bar, or an apple and a small handful of mixed nuts.";
  } else if (dietPref === 'vegetarian') {
    breakfast = goal === 'loss' ? "Low-fat cottage cheese with sliced tomatoes and black pepper." : "Oatmeal with berries, vegetarian protein powder, and mixed nuts.";
    lunch     = goal === 'gain' ? "Lentil stew with whole-grain bread and Greek yogurt." : "Tofu scramble with bell peppers and a side of brown rice.";
    dinner    = goal === 'loss' ? "Paneer tikka (baked) with mint chutney and a side salad." : "Baked eggplant parmesan (reduced cheese) and a side salad.";
    snack     = "Greek yogurt, an apple, or a handful of mixed nuts.";
  } else {
    breakfast = goal === 'loss' ? "Tofu scramble with turmeric, nutritional yeast, and vegetables." : "Oatmeal with flax seeds, banana, and a plant-based protein shake.";
    lunch     = goal === 'gain' ? "Black bean burgers on whole-wheat buns with avocado." : "Large quinoa and chickpea salad with vinaigrette dressing.";
    dinner    = goal === 'loss' ? "Cauliflower steak with pesto and roasted sweet potatoes." : "Taco bowl with lentils, corn, salsa, and brown rice.";
    snack     = "An apple, peanut butter, and a small handful of cashews.";
  }

  return [
    { time: 'BREAKFAST (25%)', desc: breakfast, cal: b },
    { time: 'LUNCH (35%)',     desc: lunch,      cal: l },
    { time: 'SNACK (10%)',     desc: snack,      cal: s },
    { time: 'DINNER (30%)',    desc: dinner,      cal: d },
  ];
}

export default function ResultView({ profile, onEdit }) {
  const { name, bmi, bmiCategory, targetCalories, protein, water, adviceText, goal, dietPreference } = profile;

  const bmiColor = bmiCategory === 'Healthy Weight' ? '#2ecc71' : bmiCategory === 'Obese' ? '#e74c3c' : '#f39c12';
  const meals = getMealPlan(targetCalories, goal, dietPreference);

  const carbs = Math.round(targetCalories * 0.45 / 4);
  const fat   = Math.round(targetCalories * 0.25 / 9);

  return (
    <div className="view">
      <button className="btn btn-secondary" onClick={onEdit}>
        <i className="fas fa-arrow-left"></i> Edit Data
      </button>

      <h2><i className="fas fa-file-medical-alt"></i> Health Report: <span style={{ color: 'var(--primary-dark)' }}>{name}</span></h2>

      {/* Dashboard Cards */}
      <div className="results-dashboard">
        <div className="result-card">
          <h3>BMI <span className="info-icon" data-tooltip="Body Mass Index: kg / m²">i</span></h3>
          <div className="result-value" style={{ color: bmiColor }}>{bmi}</div>
          <div className="result-sub">{bmiCategory}</div>
        </div>
        <div className="result-card">
          <h3>Daily Calories <span className="info-icon" data-tooltip="Based on TDEE + Goal adjustment.">i</span></h3>
          <div className="result-value">{targetCalories}</div>
          <div className="result-sub">Kcal / Day</div>
        </div>
        <div className="result-card">
          <h3>Protein Needs <span className="info-icon" data-tooltip="Essential for muscle repair and growth.">i</span></h3>
          <div className="result-value">{protein}</div>
          <div className="result-sub">Grams / Day</div>
        </div>
        <div className="result-card">
          <h3>Hydration <span className="info-icon" data-tooltip="Formula: Weight(kg) / 15">i</span></h3>
          <div className="result-value">{water}</div>
          <div className="result-sub">Liters / Day</div>
        </div>
      </div>

      {/* Activity Recommendation */}
      <div className="result-card" style={{ marginBottom: 20, borderLeftColor: '#f39c12' }}>
        <h3><i className="fas fa-heartbeat"></i> AI Physical Activity Recommendation</h3>
        <p style={{ fontSize: '1.05rem', lineHeight: 1.55, marginTop: 8 }}>{adviceText}</p>
      </div>

      {/* Meal Plan */}
      <div className="meal-plan-container">
        <h3><i className="fas fa-utensils"></i> Suggested Daily Meal Plan</h3>
        <p style={{ color: '#666', fontSize: '0.9rem', marginBottom: 15 }}>
          Based on your caloric needs, here is an optimized macro-split structure.
        </p>
        {meals.map(m => (
          <div className="meal-row" key={m.time}>
            <div className="meal-time">{m.time}</div>
            <div className="meal-desc">{m.desc}</div>
            <div className="meal-cal">~{m.cal} kcal</div>
          </div>
        ))}
        <div style={{ marginTop: 15, textAlign: 'right', fontSize: '0.85rem', color: '#7f8c8d' }}>
          *Macros: Aim for approx <strong>{carbs}g Carbs</strong> | <strong>{fat}g Fat</strong>
        </div>
      </div>

      {/* Gemini AI Chat */}
      <AiChat userProfile={profile} />
    </div>
  );
}
