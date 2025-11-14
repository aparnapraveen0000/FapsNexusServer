import React, { useState } from "react";
import "./stock.css"; 
import searchIcon from "../../components/assets/search.png";
import logo from "../../components/assets/stock-icon.png";
import cancelIcon from '../../components/assets/iconoir_cancel.png';
import { useNavigate } from "react-router-dom";

const data = [
  { id: 1, ProductName: "Coffee", Barcode: "434567", Quantity: 20, BOM: "Pcs", SellingPrice: 2000, TicketPrice: 2000, status: "green", active: true },
  { id: 2, ProductName: "Water", Barcode: "434567", Quantity: 20, BOM: "Pcs", SellingPrice: 6000, TicketPrice: 6000, status: "green", active: true },
  { id: 3, ProductName: "Card 10 JD", Barcode: "434567", Quantity: 20, BOM: "Nos", SellingPrice: 9000, TicketPrice: 9000, status: "blue", active: true },
  { id: 4, ProductName: "Card 20 JD", Barcode: "134567", Quantity: 20, BOM: "Nos", SellingPrice: 10500, TicketPrice: 10500, status: "green", active: true },
  { id: 5, ProductName: "Time Band 1 Hr", Barcode: "234567", Quantity: 20, BOM: "Pcs", SellingPrice: 10500, TicketPrice: 10500, status: "green", active: true },
  { id: 6, ProductName: "Hot Choco", Barcode: "434567", Quantity: 12, BOM: "Nos", SellingPrice: 10500, TicketPrice: 10500, status: "red", active: true },
  { id: 7, ProductName: "Card 20 JD", Barcode: "434567", Quantity: 12, BOM: "Nos", SellingPrice: 10500, TicketPrice: 10500, status: "red", active: true },
  { id: 8, ProductName: "Card 20 JD", Barcode: "104567", Quantity: 12, BOM: "Nos", SellingPrice: 10500, TicketPrice: 10500, status: "green", active: true },
  { id: 6, ProductName: "Hot Choco", Barcode: "434567", Quantity: 12, BOM: "Nos", SellingPrice: 10500, TicketPrice: 10500, status: "blue", active: true },
  { id: 7, ProductName: "Card 20 JD", Barcode: "434567", Quantity: 12, BOM: "Nos", SellingPrice: 10500, TicketPrice: 10500, status: "blue", active: true },
  { id: 6, ProductName: "Hot Choco", Barcode: "434567", Quantity: 12, BOM: "Nos", SellingPrice: 10500, TicketPrice: 10500, status: "blue", active: true },
];

const StockTable = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [showAdjustModal, setShowAdjustModal] = useState(false);
  const [selectedLocation, setSelectedLocation] = useState('Wonderland');
  const navigate = useNavigate();

  const filtered = data.filter((row) =>
    row.ProductName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    row.Barcode.toLowerCase().includes(searchTerm.toLowerCase()) ||
    row.Quantity.toString().includes(searchTerm.toLowerCase()) || 
    row.BOM.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="separated-table-container">
      <div className="stock-headers">
        <div className="breadcrumb-section">
          <span className="breadcrumb-inventory">Inventory</span>
         
          <span className="breadcrumb-stocks">Stocks</span>
        </div>
      </div>

      <div className="stock-subheader">
        <div className="subheader-left">
          <img src={logo} alt="Stock Logo" className="stock-logo" />
          <h2 className="stock-title">Stock</h2>
          <label className="active-checkbox">
            <input type="checkbox" />
            <span>Active Product Only</span>
          </label>
        </div>
        <div className="subheader-right">
          <button className="header-btn refresh-btn">
            <span className="btn-icon">🔄</span>
            Refresh
          </button>
          <button className="header-btn print-btn">
            <span className="btn-icon">🖨️</span>
            Print
          </button>
          <button className="header-btn export-btn">
            <span className="btn-icon">⬇️</span>
            Export
          </button>
          <button className="header-btn save-btn">
            <span className="btn-icon">💾</span>
            Save
          </button>
        </div>
      </div>

      {/* New Top Section with Location and Buttons */}
      <div className="stock-top-section">
        <div className="location-selector">
          <label className="location-label">Location</label>
          <select 
            className="location-dropdown"
            value={selectedLocation}
            onChange={(e) => setSelectedLocation(e.target.value)}
          >
            <option value="Wonderland">Wonderland</option>
            <option value="Downtown">Downtown</option>
            <option value="Uptown">Uptown</option>
          </select>
        </div>

        <div className="action-buttons-group">
          <button className="action-btn quick-inventory" onClick={() => navigate('/quickinventory')}>
            Quick Inventory
          </button>
          <button className="action-btn adjust-inventory" onClick={() => setShowAdjustModal(true)}>
            Adjust Inventory
          </button>
          <button className="action-btn transfer-inventory" onClick={() => navigate('/transferstock')}>
            Transfer Inventory
          </button>
        </div>
      </div>

      {/* Filter Section */}
      <div className="filter-section">
        <div className="filter-left">
          <label className="switch">
            <input type="checkbox" />
            <span className="slider red-toggle"></span>
            Negative quantity
          </label>

          <label className="switch">
            <input type="checkbox" />
            <span className="slider green-toggle"></span>
            Non Zero quantity
          </label>

          <label className="switch">
            <input type="checkbox" />
            <span className="slider gray-toggle"></span>
            Zero quantity
          </label>

          <div className="separated-search-container">
            <img src={searchIcon} alt="Search" className="separated-search-icon" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="separated-search-input"
              placeholder="product search"
            />
          </div>
        </div>

        <div className="product-count-section">
          <span className="count-label">Product count: 8</span>
          <div className="count-badges">
            <span className="count-badge red-badge">-2</span>
            <span className="count-badge blue-badge">3</span>
            <span className="count-badge green-badge">8</span>
          </div>
        </div>
      </div>

      {/* Table Header */}
      <div className="separated-table-header">
        <div className="separated-header-cell separated-col-active">
          <span>Active</span>
        </div>
        <div className="separated-header-cell separated-col-id">
          <span>Id</span>
          <div className="separated-sort-arrows">
            <div className="separated-arrow-up"></div>
            <div className="separated-arrow-down"></div>
          </div>
        </div>
        <div className="separated-header-cell separated-col-productname">
          <span>Product name</span>
          <div className="separated-sort-arrows">
            <div className="separated-arrow-up"></div>
            <div className="separated-arrow-down"></div>
          </div>
        </div>
        <div className="separated-header-cell separated-col-barcode">
          <span>Barcode</span>
          <div className="separated-sort-arrows">
            <div className="separated-arrow-up"></div>
            <div className="separated-arrow-down"></div>
          </div>
        </div>
        <div className="separated-header-cell separated-col-quantity">
          <span>Quantity</span>
          <div className="separated-sort-arrows">
            <div className="separated-arrow-up"></div>
            <div className="separated-arrow-down"></div>
          </div>
        </div>
        <div className="separated-header-cell separated-col-bom">
          <span>BOM</span>
          <div className="separated-sort-arrows">
            <div className="separated-arrow-up"></div>
            <div className="separated-arrow-down"></div>
          </div>
        </div>
        <div className="separated-header-cell separated-col-price">
          <span>Selling Price</span>
          <div className="separated-sort-arrows">
            <div className="separated-arrow-up"></div>
            <div className="separated-arrow-down"></div>
          </div>
        </div>
        <div className="separated-header-cell separated-col-price">
          <span>Ticket Price</span>
          <div className="separated-sort-arrows">
            <div className="separated-arrow-up"></div>
            <div className="separated-arrow-down"></div>
          </div>
        </div>
      </div>

      {/* Table Content */}
      <div className="separated-table-content">
        {filtered.map((row, index) => (
          <div key={index} className={`separated-table-row ${index % 2 === 1 ? 'separated-row-yellow' : ''}`}>
            <div className="separated-cell separated-col-active">
              <span className={`status-dot ${row.status}`}></span>
            </div>
            <div className="separated-cell separated-col-id">
              {row.id}
            </div>
            <div className="separated-cell separated-col-productname">{row.ProductName}</div>
            <div className="separated-cell separated-col-barcode">{row.Barcode}</div>
            <div className="separated-cell separated-col-quantity">{row.Quantity}</div>
            <div className="separated-cell separated-col-bom">{row.BOM}</div>
            <div className="separated-cell separated-col-price">{row.SellingPrice}</div>
            <div className="separated-cell separated-col-price">{row.TicketPrice}</div>
          </div>
        ))}
      </div>

      {/* Adjust Inventory Modal */}
      {showAdjustModal && (
        <div className="adjust-overlay">
          <div className="adjust-container">
            <div className="adjust-header">
              <h2 className="adjust-title">Adjust Inventory</h2>
              <button onClick={() => setShowAdjustModal(false)} className="adjust-button">
                <img src={cancelIcon} alt="Close button" className="adjust-close"/>
              </button>
            </div>

            <div className="adjust-body">
              <div className="adjust-box">
                <div className="adjust-product-info">
                  <p>Product : Pepsi 330 ML</p>
                  <p>Barcode : 2323845</p>
                </div>

                <div className="adjust-details">
                  <div className="adjust-quantity">
                    <label>Received Quantity</label>
                    <input
                      type="number"
                      defaultValue="12"
                      className="adjust-qty-input"
                    />
                  </div>

                  <div className="adjust-stock-info">
                    <p>Current Counter Stock : 100</p>
                    <p>Adjusted Counter Stock : 100</p>
                  </div>
                </div>
              </div>
            </div>

            <hr className="adjust-divider" />

            <div className="adjust-actions">
              <button className="adjust-save-btn">Save</button>
              <button className="adjust-cancel-btn" onClick={() => setShowAdjustModal(false)}>Close</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default StockTable;