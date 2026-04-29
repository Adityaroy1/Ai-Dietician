import React, { useState } from 'react';

export default function InputView({ onHome, onSubmit }) {
  const [heightUnit, setHeightUnit] = useState('cm');
  const [error, setError] = useState(false);

  const handleSubmit = () => {
    const name   = document.getElementById('name').value;
    const age    = document.getElementById('age').value;
    const weight = document.getElementById('weight').value;
    const height = document.getElementById('height').value;

    if (!name || !age || !weight || !height) {
      setError(true);
      return;
    }
    setError(false);

    const gender         = document.getElementById('gender').value;
    const wUnit          = document.getElementById('weight-unit').value;
    const heightInches   = document.getElementById('height-inches').value;
    const activity       = parseFloat(document.getElementById('activity').value);
    const goal           = document.getElementById('goal').value;
    const dietPreference = document.getElementById('diet-preference').value;

    let weightKg = wUnit === 'lbs' ? weight / 2.20462 : parseFloat(weight);
    let heightCm;
    if (heightUnit === 'ft') {
      heightCm = (parseFloat(height) * 30.48) + ((parseFloat(heightInches) || 0) * 2.54);
    } else {
      heightCm = parseFloat(height);
    }

    const heightM = heightCm / 100;
    const bmi = (weightKg / (heightM * heightM)).toFixed(1);
    let bmiCategory = bmi < 18.5 ? 'Underweight' : bmi < 24.9 ? 'Healthy Weight' : bmi < 29.9 ? 'Overweight' : 'Obese';

    let bmr = gender === 'male'
      ? (10 * weightKg) + (6.25 * heightCm) - (5 * age) + 5
      : (10 * weightKg) + (6.25 * heightCm) - (5 * age) - 161;

    const tdee = bmr * activity;
    let targetCalories = goal === 'loss' ? tdee - 500 : goal === 'gain' ? tdee + 400 : tdee;
    targetCalories = Math.round(targetCalories);

    let adviceText = goal === 'loss'
      ? "Prioritize HIIT 2x/week and daily steady cardio (walking). Focus on volume eating (vegetables) to stay full."
      : goal === 'gain'
      ? "Focus on hypertrophy training 4-5x/week. Eat protein within 30 mins of working out."
      : "Mix cardiovascular health (running/swimming) with functional strength training to keep joints healthy.";

    const proteinMultiplier = (goal === 'gain' || goal === 'loss') ? 1.2 : 0.8;
    const protein = Math.round(weightKg * proteinMultiplier);
    const water   = (weightKg / 15).toFixed(1);

    onSubmit({
      name, bmi, bmiCategory, targetCalories, protein, water,
      adviceText, goal, dietPreference
    });
  };

  return (
    <div className="view">
      <div style={{ textAlign: 'center', position: 'relative' }}>
        <button className="btn btn-secondary" onClick={onHome}
          style={{ position: 'absolute', left: 0, top: 0, width: 'auto', margin: 0 }}>
          <i className="fas fa-home"></i> Home
        </button>
        <h1 style={{ marginBottom: 10, marginTop: 0 }}><i className="fas fa-leaf"></i> Your Details</h1>
        <p style={{ marginBottom: 30 }}>Enter your stats for a precise calculation.</p>
      </div>

      <div className="form-grid">
        <div className="form-group full-width">
          <label>Full Name</label>
          <input type="text" id="name" placeholder="Ex: John Doe" />
        </div>

        <div className="form-group">
          <label>Age</label>
          <input type="number" id="age" placeholder="Years" min="10" max="120" />
        </div>

        <div className="form-group">
          <label>Gender <span className="info-icon" data-tooltip="Biological sex is used to determine BMR as muscle mass distribution differs significantly.">i</span></label>
          <select id="gender">
            <option value="male">Male</option>
            <option value="female">Female</option>
          </select>
        </div>

        <div className="form-group">
          <label>Weight</label>
          <div style={{ display: 'flex', gap: 10 }}>
            <input type="number" id="weight" placeholder="0" style={{ flex: 2 }} />
            <select id="weight-unit" style={{ flex: 1 }}>
              <option value="kg">kg</option>
              <option value="lbs">lbs</option>
            </select>
          </div>
        </div>

        <div className="form-group">
          <label>Height <span className="info-icon" data-tooltip="1 ft = 30.48 cm, 1 inch = 2.54 cm">i</span></label>
          <div style={{ display: 'flex', gap: 10 }}>
            <input type="number" id="height" placeholder={heightUnit === 'ft' ? 'Feet' : 'Centimeters'} style={{ flex: 2 }} />
            {heightUnit === 'ft' && (
              <input type="number" id="height-inches" placeholder="Inches" style={{ flex: 1 }} />
            )}
            {heightUnit !== 'ft' && (
              <input type="number" id="height-inches" placeholder="Inches" style={{ display: 'none' }} />
            )}
            <select id="height-unit" style={{ flex: 1 }} value={heightUnit} onChange={e => setHeightUnit(e.target.value)}>
              <option value="cm">cm</option>
              <option value="ft">ft + in</option>
            </select>
          </div>
        </div>

        <div className="form-group full-width">
          <label>Activity Level <span className="info-icon" data-tooltip="Estimates TDEE (Total Daily Energy Expenditure). Be honest for accurate results!">i</span></label>
          <select id="activity">
            <option value="1.2">Sedentary (Office job, little exercise)</option>
            <option value="1.375">Lightly Active (Exercise 1-3 days/week)</option>
            <option value="1.55">Moderately Active (Exercise 3-5 days/week)</option>
            <option value="1.725">Very Active (Heavy exercise 6-7 days/week)</option>
            <option value="1.9">Athlete / Intense Training (2x per day)</option>
          </select>
        </div>

        <div className="form-group full-width">
          <label>Diet Preference</label>
          <select id="diet-preference">
            <option value="non-vegetarian">Non-Vegetarian</option>
            <option value="vegetarian">Vegetarian</option>
            <option value="vegan">Vegan</option>
          </select>
        </div>

        <div className="form-group full-width">
          <label>Health Goal</label>
          <select id="goal">
            <option value="loss">Lose Fat (Healthy Weight Loss)</option>
            <option value="maintain">Maintain Current Weight</option>
            <option value="gain">Build Muscle / Gain Weight</option>
          </select>
        </div>
      </div>

      <button className="btn" onClick={handleSubmit}>
        Generate Analysis <i className="fas fa-magic"></i>
      </button>
      {error && (
        <div className="error-msg">
          <i className="fas fa-exclamation-circle"></i> Please fill in all fields (Name, Age, Weight, Height).
        </div>
      )}
    </div>
  );
}
