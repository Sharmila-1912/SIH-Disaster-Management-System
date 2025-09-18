/* global.css */

/* General reset */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

/* Body defaults */
body {
  font-family: Arial, sans-serif;
  background-color: #f8f9fa;
  color: #333;
  line-height: 1.6;
}

/* Container */
.container {
  width: 90%;
  max-width: 1200px;
  margin: auto;
  padding: 20px;
}

/* Headings */
h1, h2, h3 {
  margin-bottom: 15px;
  text-align: center;
}

/* Buttons */
button {
  padding: 8px 15px;
  margin: 5px;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  background: #007bff;
  color: white;
  transition: background 0.3s ease;
}

button:hover {
  background: #0056b3;
}

/* Cards (used in DonateFood, etc.) */
.card {
  border: 1px solid #ccc;
  border-radius: 10px;
  box-shadow: 0 2px 5px rgba(0,0,0,0.1);
  background: white;
  margin: 10px;
  padding: 15px;
  text-align: center;
  flex: 1 1 300px; /* responsive flex */
}

.card img {
  width: 100%;
  height: 200px;
  object-fit: cover;
  border-radius: 8px;
}

/* Grid layout */
.grid {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-around;
}

/* Table styles */
table {
  width: 100%;
  border-collapse: collapse;
  margin-top: 20px;
}

table th, table td {
  padding: 10px;
  text-align: center;
  border: 1px solid #ddd;
}

/* Responsive design */
@media (max-width: 768px) {
  .container {
    width: 95%;
    padding: 10px;
  }

  .grid {
    flex-direction: column;
    align-items: center;
  }

  .card {
    width: 100%;
    max-width: 400px;
  }

  table th, table td {
    font-size: 14px;
    padding: 8px;
  }
}

@media (max-width: 480px) {
  h1, h2, h3 {
    font-size: 18px;
  }

  button {
    width: 100%;
    padding: 12px;
  }

  .card img {
    height: 150px;
  }
}
