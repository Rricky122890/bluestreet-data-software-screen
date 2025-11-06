import React, { useState, useEffect } from "react";
import DataCard from "./DataCard";
import datasets from "../datasets";
// Mock dataset data

const DatasetSearch = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredDatasets, setFilteredDatasets] = useState(datasets);
  const [priceFilter, setPriceFilter] = useState("all");
  const [qualityFilter, setQualityFilter] = useState("all");
  const [sortBy, setSortBy] = useState("name");

  console.log(searchTerm);

  // Search and filter logic
  useEffect(() => {
    let result = datasets;

    // Search filter
    if (searchTerm) {
      result = result.filter(
        (dataset) =>
          dataset.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          dataset.description
            .toLowerCase()
            .includes(searchTerm.toLowerCase()) ||
          dataset.provider.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Price filter
    if (priceFilter !== "all") {
      if (priceFilter === "low") {
        result = result.filter((dataset) => dataset.price < 2000);
      } else if (priceFilter === "medium") {
        result = result.filter(
          (dataset) => dataset.price >= 2000 && dataset.price < 3500
        );
      } else if (priceFilter === "high") {
        result = result.filter((dataset) => dataset.price >= 3500);
      }
    }

    // Quality filter
    if (qualityFilter !== "all") {
      if (qualityFilter === "high") {
        result = result.filter((dataset) => dataset.qualityScore >= 90);
      } else if (qualityFilter === "medium") {
        result = result.filter(
          (dataset) => dataset.qualityScore >= 80 && dataset.qualityScore < 90
        );
      } else if (qualityFilter === "low") {
        result = result.filter((dataset) => dataset.qualityScore < 80);
      }
    }

    // Sorting
    if (sortBy === "name") {
      result.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortBy === "price-low") {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-high") {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === "quality") {
      result.sort((a, b) => b.qualityScore - a.qualityScore);
    } else if (sortBy === "records") {
      result.sort((a, b) => b.records - a.records);
    }

    setFilteredDatasets(result);
  }, [searchTerm, priceFilter, qualityFilter, sortBy]);

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
  };

  return (
    <div className="container mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6" style={{ color: "#2563eb" }}>
        Dataset Marketplace
      </h1>

      {/* Search and Filters Section */}
      <div
        className="bg-white p-6 rounded-lg shadow-md mb-6"
        style={{ border: "1px solid #e5e7eb" }}
      >
        {/* Search Input */}
        <div className="mb-4">
          <input
            type="text"
            placeholder="Search datasets..."
            value={searchTerm}
            onChange={handleSearchChange}
            className="w-full p-3 border border-gray-300 rounded-lg"
            style={{ fontSize: "16px" }}
          />
        </div>

        {/* Filters */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Price Filter */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Price Range
            </label>
            <select
              value={priceFilter}
              onChange={(e) => setPriceFilter(e.target.value)}
              className="w-full p-2 border border-gray-300 rounded-md"
            >
              <option value="all">All Prices</option>
              <option value="low">Under $2,000</option>
              <option value="medium">$2,000 - $3,500</option>
              <option value="high">$3,500+</option>
            </select>
          </div>

          {/* Quality Filter */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Quality Score
            </label>
            <select
              value={qualityFilter}
              onChange={(e) => setQualityFilter(e.target.value)}
              className="w-full p-2 border border-gray-300 rounded-md"
            >
              <option value="all">All Quality Levels</option>
              <option value="high">90+ (Premium)</option>
              <option value="medium">80-89 (Good)</option>
              <option value="low">Under 80 (Basic)</option>
            </select>
          </div>

          {/* Sort By */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Sort By
            </label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full p-2 border border-gray-300 rounded-md"
            >
              <option value="name">Name (A-Z)</option>
              <option value="price-low">Price (Low to High)</option>
              <option value="price-high">Price (High to Low)</option>
              <option value="quality">Quality Score</option>
              <option value="records">Record Count</option>
            </select>
          </div>
        </div>
      </div>

      {/* Results Section */}
      <div className="mb-4">
        <p className="text-gray-600">
          Showing {filteredDatasets.length} datasets
        </p>
      </div>

      {/* Dataset Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredDatasets.map((dataset) => (
          <DataCard
            key={dataset.id}
            {...dataset}
            onViewDetails={() => alert("View details for: " + dataset.name)}
            onRequestSample={() => alert("Request sample for: " + dataset.name)}
          />
        ))}
      </div>

      {filteredDatasets.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">
            No datasets found matching your criteria.
          </p>
          <button
            className="mt-4 text-blue-600 hover:text-blue-800"
            onClick={() => {
              setSearchTerm("");
              setPriceFilter("all");
              setQualityFilter("all");
            }}
          >
            Clear all filters
          </button>
        </div>
      )}
    </div>
  );
};

export default DatasetSearch;
