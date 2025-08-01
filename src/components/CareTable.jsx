import React from 'react';
import './CareTable.css';

export default function CareTable() {
  return (
    <section className="care-table">
      <h2>Brazilwood Plant Care</h2>
      <table>
        <thead>
          <tr>
            <th>Care Requirement</th>
            <th>Tips & Instructions</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Light</td>
            <td>Bright, indirect sunlight for 6–8 hours a day.</td>
          </tr>
          <tr>
            <td>Water</td>
            <td>Change the water every 2 weeks. Use RO or bottled water, avoid tap water.</td>
          </tr>
          <tr>
            <td>Humidity</td>
            <td>Moderate humidity. Mist occasionally in dry environments.</td>
          </tr>
          <tr>
            <td>Pruning</td>
            <td>Trim yellow or dead leaves regularly to encourage growth.</td>
          </tr>
        </tbody>
      </table>
    </section>
  );
}
