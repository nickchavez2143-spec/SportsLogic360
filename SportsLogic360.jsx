import React, { useState } from "react";

const API_KEY = "YOUR_API_KEY_HERE";

export default function SportsLogic360() {
  const [selectedTeam, setSelectedTeam] = useState("");
  const [selectedPosition, setSelectedPosition] = useState("QB");

  const teams = [
    "Dallas Cowboys",
    "Philadelphia Eagles",
    "Kansas City Chiefs",
    "San Francisco 49ers",
    "Baltimore Ravens",
  ];

  const positions = ["QB", "RB", "WR", "TE", "K"];

  return (
    <div style={{ minHeight: "100vh", background: "#0b1220", color: "white" }}>
      <header style={{ padding: "24px", borderBottom: "1px solid #1f2937" }}>
        <h1 style={{ fontSize: "32px", margin: 0 }}>SportsLogic360</h1>
        <p style={{ color: "#9ca3af" }}>
          Detailed insights. Game changing decisions.
        </p>
      </header>

      <main style={{ padding: "24px" }}>
        <section
          style={{
            background: "#111827",
            padding: "20px",
            borderRadius: "12px",
            marginBottom: "24px",
          }}
        >
          <h2>Position vs Defense</h2>

          <label>Select Defense</label>
          <select
            value={selectedTeam}
            onChange={(e) => setSelectedTeam(e.target.value)}
            style={{ display: "block", margin: "10px 0", padding: "10px" }}
          >
            <option value="">Choose Team</option>
            {teams.map((team) => (
              <option key={team} value={team}>
                {team}
              </option>
            ))}
          </select>

          <label>Select Position</label>
          <select
            value={selectedPosition}
            onChange={(e) => setSelectedPosition(e.target.value)}
            style={{ display: "block", margin: "10px 0", padding: "10px" }}
          >
            {positions.map((pos) => (
              <option key={pos} value={pos}>
                {pos}
              </option>
            ))}
          </select>
        </section>

        <section
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: "16px",
          }}
        >
          <FeatureCard title="Weather Edge" text="Analyze player performance by weather conditions." />
          <FeatureCard title="Stadium Edge" text="Compare stats by stadium, field type, and location." />
          <FeatureCard title="Defense Disrupters" text="Find defensive players who impact offensive production." />
          <FeatureCard title="Starter Tracker" text="Show only current starters and update dynamically." />
          <FeatureCard title="Fantasy Points" text="Standard and PPR scoring by position." />
          <FeatureCard title="Player Game Logs" text="Every game played against the selected defense." />
        </section>

        <PlayerTable position={selectedPosition} defense={selectedTeam} />
      </main>
    </div>
  );
}

function FeatureCard({ title, text }) {
  return (
    <div
      style={{
        background: "#111827",
        padding: "18px",
        borderRadius: "12px",
        border: "1px solid #1f2937",
      }}
    >
      <h3>{title}</h3>
      <p style={{ color: "#9ca3af" }}>{text}</p>
    </div>
  );
}

function PlayerTable({ position, defense }) {
  const columnsByPosition = {
    QB: ["Player", "Games", "Pass Yds", "Pass TD", "INT", "Rush Yds", "Fantasy Pts"],
    RB: ["Player", "Games", "Rush Yds", "Rush TD", "Rec", "Rec Yds", "Fantasy Pts"],
    WR: ["Player", "Games", "Targets", "Rec", "Rec Yds", "Rec TD", "Fantasy Pts"],
    TE: ["Player", "Games", "Targets", "Rec", "Rec Yds", "Rec TD", "Fantasy Pts"],
    K: ["Player", "Games", "FGM", "FGA", "XPM", "XPA", "Fantasy Pts"],
  };

  const columns = columnsByPosition[position];

  return (
    <section
      style={{
        marginTop: "24px",
        background: "#111827",
        padding: "20px",
        borderRadius: "12px",
      }}
    >
      <h2>
        {position} Stats vs {defense || "Selected Defense"}
      </h2>

      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr>
            {columns.map((col) => (
              <th
                key={col}
                style={{
                  textAlign: "left",
                  padding: "10px",
                  borderBottom: "1px solid #374151",
                }}
              >
                {col}
              </th>
            ))}
          </tr>
        </thead>

        <tbody>
          <tr>
            {columns.map((col) => (
              <td
                key={col}
                style={{
                  padding: "10px",
                  borderBottom: "1px solid #1f2937",
                  color: "#d1d5db",
                }}
              >
                —
              </td>
            ))}
          </tr>
        </tbody>
      </table>
    </section>
  );
}
