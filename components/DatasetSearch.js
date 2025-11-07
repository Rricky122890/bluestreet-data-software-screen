import React, { useState, useEffect } from "react";
import DataCard from "./DataCard";
import FilterBar from "./FilterBar";
import datasets from "../datasets";
// Mock dataset data

const DatasetSearch = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredDatasets, setFilteredDatasets] = useState(datasets);
  const [priceFilter, setPriceFilter] = useState("all");
  const [qualityFilter, setQualityFilter] = useState("all");
  const [sortBy, setSortBy] = useState("name");

  // Search and filter logic
  useEffect(() => {
    let result = [...datasets];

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

  const handleClearFilters = () => {
    setSearchTerm("");
    setPriceFilter("all");
    setQualityFilter("all");
    setSortBy("name");
  };

  return (
    <div className="container mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6" style={{ color: "#2563eb" }}>
        Dataset Marketplace
      </h1>

      {/* Search and Filters Section */}
      <FilterBar
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        priceFilter={priceFilter}
        setPriceFilter={setPriceFilter}
        qualityFilter={qualityFilter}
        setQualityFilter={setQualityFilter}
        sortBy={sortBy}
        setSortBy={setSortBy}
        onClearFilters={handleClearFilters}
      />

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
