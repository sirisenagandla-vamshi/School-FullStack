import React, { useEffect, useState } from "react";
import axios from "axios";

export default function ShowSchool() {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const { data } = await axios.get("http://localhost:5000/api/schools");
        setRows(data || []);
      } catch (e) {
        console.error(e);
        alert("Failed to fetch schools");
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  if (loading) return <div className="text-center mt-5">Loading...</div>;

  return (
    <div className="container py-5">
      {/* 🔹 Page Title Section */}
      <div className="text-center mb-5">
        <h1 className="fw-bold text-primary display-5">🏫 Schools Directory</h1>
        <p className="text-muted fs-5">
          Browse the list of registered schools with their details.
        </p>
        <hr className="w-25 mx-auto border-3 border-primary" />
      </div>

      {/* 🔹 School Cards */}
      {rows.length === 0 ? (
        <div className="alert alert-info text-center">No schools yet.</div>
      ) : (
        <div className="row g-4">
          {rows.map((s) => (
            <div className="col-md-4" key={s.id}>
              <div className="card h-100 shadow-sm border-0 school-card">
                {s.image && (
                  <img
                    className="card-img-top"
                    alt={s.name}
                    src={`http://localhost:5000/images/${s.image}`}
                    style={{ objectFit: "cover", height: 200 }}
                    onError={(e) =>
                      (e.currentTarget.src =
                        "https://via.placeholder.com/600x200?text=No+Image")
                    }
                  />
                )}
                <div className="card-body">
                  <h5 className="card-title fw-bold text-dark">{s.name}</h5>
                  <p className="card-text text-secondary mb-1">{s.address}</p>
                  <p className="card-text text-secondary mb-1">
                    {s.city}, {s.state}
                  </p>
                  <p className="card-text mb-1">
                    <strong>📞</strong> {s.contact || "N/A"}
                  </p>
                  <p className="card-text">
                    <strong>✉️</strong> {s.email_id || "N/A"}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
