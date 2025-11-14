import React, { useState, useEffect } from "react";
import "./locationtable.css";
import AddLocation from "./AddLocation";
import { useNavigate } from "react-router-dom";
import searchIcon from "../components/assets/Vector.png";
import locationIcon from "../components/assets/location.png";
import { locationService } from "../services/api";

const HeaderCell = ({ label }) => (
  <div className="loc_tab-header-container">
    <span className="loc_tab-header-text">{label}</span>
    <div className="loc_tab-sort-icons">
      <span className="loc_tab-arrow loc_tab-up1"></span>
      <span className="loc_tab-arrow loc_tab-down1"></span>
    </div>
  </div>
);

const LocationTable = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [locations, setLocations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Fetch locations on component mount
  useEffect(() => {
    fetchLocations();
  }, []);

  const fetchLocations = async () => {
    try {
      setLoading(true);
      setError(null);
      // Use getAllLocations (REST endpoint: GET /api/Location/all)
      const response = await locationService.getAllLocations();

      // The API returns { data: [...] }
      setLocations(Array.isArray(response) ? response : (response.data || []));
    } catch (err) {
      console.error("Error fetching locations:", err);
      setError(err.response?.data?.error || err.message || "Failed to fetch locations");
    } finally {
      setLoading(false);
    }
  };

  const handleRefresh = () => {
    fetchLocations();
  };

  const filtered = locations.filter((row) => {
    const matchesSearch =
      row.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      row.address?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      row.phoneno?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      row.id?.toString().includes(searchTerm);

    return matchesSearch;
  });

  const handleAddLocation = () => {
    setIsModalOpen(true);
    document.body.classList.add("modal-open");
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    document.body.classList.remove("modal-open");
    // Refresh locations after adding
    fetchLocations();
  };

  if (loading) {
    return (
      <div className="loc_tab-table-container">
        <div style={{ textAlign: "center", padding: "50px" }}>
          Loading locations...
        </div>
      </div>
    );
  }

  return (
    <div className="loc_tab-table-container">
      {/* Section Header */}
      <div className="loc_tab-section-header">
        <div className="loc_tab-section-title-container">
          <img src={locationIcon} alt="Location" className="loc_tab-title-icon" />
          <h2 className="loc_tab-section-title">Location Table</h2>
        </div>
      </div>

      {/* Top Bar */}
      <div className="loc_tab-top-bar">
        <div className="loc_tab-search-container">
          <img src={searchIcon} alt="Search" className="loc_tab-search-icon" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="loc_tab-search-input"
            placeholder="Search"
          />
        </div>

        <div className="loc_tab-action-buttons">
          <button
            className="loc_tab-btn loc_tab-btn-add"
            onClick={handleAddLocation}
          >
            Add
          </button>
          <button
            className="loc_tab-btn loc_tab-btn-refresh"
            onClick={handleRefresh}
          >
            Refresh
          </button>
          <button className="loc_tab-btn loc_tab-btn-close">Close</button>
        </div>
      </div>

      {/* Error Message */}
      {error && (
        <div
          style={{
            padding: "10px",
            backgroundColor: "#fee",
            color: "#c00",
            marginBottom: "10px",
            borderRadius: "4px",
          }}
        >
          {error}
        </div>
      )}

      {/* Table */}
      <div className="loc_tab-table-wrapper">
        <div className="loc_tab-table-scroll">
          <table className="loc_tab-custom-table">
            <thead>
              <tr>
                <th>
                  <HeaderCell label="ID" />
                </th>
                <th>
                  <HeaderCell label="Location Name" />
                </th>
                <th>
                  <HeaderCell label="Address" />
                </th>
                <th>
                  <HeaderCell label="Phone No" />
                </th>
                <th>
                  <HeaderCell label="Tax ID" />
                </th>
                <th>
                  <HeaderCell label="Decimal Points" />
                </th>
                <th>
                  <HeaderCell label="Cash Symbol" />
                </th>
                <th>
                  <HeaderCell label="Address Tag" />
                </th>
                <th>
                  <HeaderCell label="From Time" />
                </th>
                <th>
                  <HeaderCell label="To Time" />
                </th>
                <th>
                  <HeaderCell label="Footer" />
                </th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td
                    colSpan="11"
                    style={{ textAlign: "center", padding: "20px" }}
                  >
                    No locations found
                  </td>
                </tr>
              ) : (
                filtered.map((row, index) => (
                  <tr key={row.id || index}>
                    <td>{row.id}</td>
                    <td>{row.name}</td>
                    <td>{row.address}</td>
                    <td>{row.phoneno}</td>
                    <td>{row.taxid}</td>
                    <td>{row.decimalpt}</td>
                    <td>{row.cashsymbol}</td>
                    <td>{row.addresst}</td>
                    <td>{row.trfromtime}</td>
                    <td>{row.trtotime}</td>
                    <td>{row.locationfooter}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="loc_tab-modal-overlay">
          <AddLocation onClose={handleCloseModal} />
        </div>
      )}
    </div>
  );
};

export default LocationTable;