import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import CrimeMapView from "../components/CrimeMapView";
import api from "../services/api";

function CrimeMap() {
  const [crimes, setCrimes] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  useEffect(() => {
    loadCrimes();
  }, []);

  useEffect(() => {
    let data = [...crimes];

    // Search by city
    if (search.trim() !== "") {
      data = data.filter((crime) =>
        crime.city.toLowerCase().includes(search.toLowerCase())
      );
    }

    // Filter by risk
    if (filter !== "All") {
      data = data.filter((crime) => crime.level === filter);
    }

    setFiltered(data);
  }, [search, filter, crimes]);

  const loadCrimes = async () => {
    try {
      const response = await api.get("/map/");

      setCrimes(response.data);
      setFiltered(response.data);
    } catch (error) {
      console.log(error);
      alert("Unable to load crime map.");
    }
  };

  return (
    <Layout>
      <h1>🌍 Crime Heatmap</h1>

      <p
        style={{
          color: "#94A3B8",
          marginBottom: "25px",
        }}
      >
        Visualize cybercrime incidents across India.
      </p>

      {/* Search + Filter */}

      <div
        style={{
          display: "flex",
          gap: "20px",
          flexWrap: "wrap",
          marginBottom: "25px",
        }}
      >
        <input
          type="text"
          placeholder="Search City..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            padding: "12px",
            width: "260px",
            borderRadius: "8px",
            border: "none",
            background: "#1E293B",
            color: "white",
          }}
        />

        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          style={{
            padding: "12px",
            borderRadius: "8px",
            border: "none",
            background: "#1E293B",
            color: "white",
          }}
        >
          <option>All</option>
          <option>High</option>
          <option>Medium</option>
          <option>Low</option>
        </select>
      </div>

      {/* Statistics */}

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))",
          gap: "20px",
          marginBottom: "30px",
        }}
      >
        <div
          style={{
            background: "#1E293B",
            padding: "20px",
            borderRadius: "10px",
          }}
        >
          <h2>{filtered.length}</h2>
          <p>Total Reports</p>
        </div>

        <div
          style={{
            background: "#1E293B",
            padding: "20px",
            borderRadius: "10px",
          }}
        >
          <h2>
            {filtered.filter((c) => c.level === "High").length}
          </h2>

          <p>High Risk</p>
        </div>

        <div
          style={{
            background: "#1E293B",
            padding: "20px",
            borderRadius: "10px",
          }}
        >
          <h2>
            {filtered.filter((c) => c.level === "Medium").length}
          </h2>

          <p>Medium Risk</p>
        </div>

        <div
          style={{
            background: "#1E293B",
            padding: "20px",
            borderRadius: "10px",
          }}
        >
          <h2>
            {filtered.filter((c) => c.level === "Low").length}
          </h2>

          <p>Low Risk</p>
        </div>
      </div>

      {/* Map */}

      <CrimeMapView crimes={filtered} />

      {/* Table */}

      <div style={{ marginTop: "35px" }}>
        <h2>Crime Reports</h2>

        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
            marginTop: "20px",
          }}
        >
          <thead>
            <tr
              style={{
                background: "#2563EB",
              }}
            >
              <th style={{ padding: "15px" }}>City</th>
              <th style={{ padding: "15px" }}>Crime</th>
              <th style={{ padding: "15px" }}>Risk</th>
              <th style={{ padding: "15px" }}>Description</th>
            </tr>
          </thead>

          <tbody>
            {filtered.map((crime) => (
              <tr
                key={crime.id}
                style={{
                  background: "#1E293B",
                }}
              >
                <td style={{ padding: "15px" }}>{crime.city}</td>

                <td style={{ padding: "15px" }}>{crime.title}</td>

                <td style={{ padding: "15px" }}>{crime.level}</td>

                <td style={{ padding: "15px" }}>
                  {crime.description}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {filtered.length === 0 && (
          <div
            style={{
              textAlign: "center",
              marginTop: "40px",
              color: "#94A3B8",
            }}
          >
            No crime reports found.
          </div>
        )}
      </div>
    </Layout>
  );
}

export default CrimeMap;