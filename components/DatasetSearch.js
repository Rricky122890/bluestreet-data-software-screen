import React, { useState, useEffect } from 'react';

// Mock dataset data
const datasets = [
  {
    id: 1,
    name: "Consumer Purchase Behavior Q3 2024",
    description: "Comprehensive dataset covering consumer purchase patterns across retail categories",
    price: 2500,
    qualityScore: 87,
    records: 1200000,
    provider: "DataCorp Analytics",
    lastUpdated: "2024-10-15"
  },
  {
    id: 2,
    name: "Social Media Sentiment Analysis",
    description: "Real-time sentiment data from major social platforms",
    price: 1800,
    qualityScore: 92,
    records: 890000,
    provider: "SocialInsights Inc",
    lastUpdated: "2024-10-20"
  },
  {
    id: 3,
    name: "Financial Markets Historical Data",
    description: "15-year historical stock market data with technical indicators",
    price: 3200,
    qualityScore: 95,
    records: 2100000,
    provider: "FinanceData Solutions",
    lastUpdated: "2024-10-18"
  },
  {
    id: 4,
    name: "Healthcare Demographics US",
    description: "Anonymized healthcare utilization patterns by demographics",
    price: 4500,
    qualityScore: 78,
    records: 750000,
    provider: "MedData Corp",
    lastUpdated: "2024-09-30"
  },
  {
    id: 5,
    name: "E-commerce Product Reviews",
    description: "Product review sentiment and rating data from top e-commerce sites",
    price: 1200,
    qualityScore: 83,
    records: 3200000,
    provider: "ReviewMetrics",
    lastUpdated: "2024-10-22"
  }
];

const DatasetSearch = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredDatasets, setFilteredDatasets] = useState(datasets);
  const [priceFilter, setPriceFilter] = useState('all');
  const [qualityFilter, setQualityFilter] = useState('all');
  const [sortBy, setSortBy] = useState('name');

  // Search and filter logic
  useEffect(() => {
    let result = datasets;

    // Search filter
    if (searchTerm) {
      result = result.filter(dataset =>
        dataset.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        dataset.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        dataset.provider.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Price filter
    if (priceFilter !== 'all') {
      if (priceFilter === 'low') {
        result = result.filter(dataset => dataset.price < 2000);
      } else if (priceFilter === 'medium') {
        result = result.filter(dataset => dataset.price >= 2000 && dataset.price < 3500);
      } else if (priceFilter === 'high') {
        result = result.filter(dataset => dataset.price >= 3500);
      }
    }

    // Quality filter
    if (qualityFilter !== 'all') {
      if (qualityFilter === 'high') {
        result = result.filter(dataset => dataset.qualityScore >= 90);
      } else if (qualityFilter === 'medium') {
        result = result.filter(dataset => dataset.qualityScore >= 80 && dataset.qualityScore < 90);
      } else if (qualityFilter === 'low') {
        result = result.filter(dataset => dataset.qualityScore < 80);
      }
    }

    // Sorting
    if (sortBy === 'name') {
      result.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortBy === 'price-low') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-high') {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'quality') {
      result.sort((a, b) => b.qualityScore - a.qualityScore);
    } else if (sortBy === 'records') {
      result.sort((a, b) => b.records - a.records);
    }

    setFilteredDatasets(result);
  }, [searchTerm, priceFilter, qualityFilter, sortBy]);

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
  };

  return (
    <div className="container mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6" style={{color: '#2563eb'}}>Dataset Marketplace</h1>

      {/* Search and Filters Section */}
      <div className="bg-white p-6 rounded-lg shadow-md mb-6" style={{border: '1px solid #e5e7eb'}}>
        {/* Search Input */}
        <div className="mb-4">
          <input
            type="text"
            placeholder="Search datasets..."
            value={searchTerm}
            onChange={handleSearchChange}
            className="w-full p-3 border border-gray-300 rounded-lg"
            style={{fontSize: '16px'}}
          />
        </div>

        {/* Filters */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Price Filter */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Price Range</label>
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
            <label className="block text-sm font-medium text-gray-700 mb-2">Quality Score</label>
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
            <label className="block text-sm font-medium text-gray-700 mb-2">Sort By</label>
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
        <p className="text-gray-600">Showing {filteredDatasets.length} datasets</p>
      </div>

      {/* Dataset Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredDatasets.map((dataset) => (
          <div className="bg-white rounded-lg shadow-md p-6 border" style={{borderColor: '#e5e7eb'}}>
            <div className="flex justify-between items-start mb-3">
              <h3 className="text-xl font-semibold text-gray-900 mb-2">{dataset.name}</h3>
              <div className="text-right">
                <div className="text-2xl font-bold text-green-600">${dataset.price.toLocaleString()}</div>
                <div className="text-sm text-gray-500">one-time</div>
              </div>
            </div>

            <p className="text-gray-600 mb-4">{dataset.description}</p>

            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <span className="text-sm text-gray-500">Provider:</span>
                <div className="font-medium">{dataset.provider}</div>
              </div>
              <div>
                <span className="text-sm text-gray-500">Records:</span>
                <div className="font-medium">{dataset.records.toLocaleString()}</div>
              </div>
              <div>
                <span className="text-sm text-gray-500">Quality Score:</span>
                <div className="font-medium">
                  <span style={{color: dataset.qualityScore >= 90 ? '#059669' : dataset.qualityScore >= 80 ? '#d97706' : '#dc2626'}}>
                    {dataset.qualityScore}/100
                  </span>
                </div>
              </div>
              <div>
                <span className="text-sm text-gray-500">Last Updated:</span>
                <div className="font-medium">{dataset.lastUpdated}</div>
              </div>
            </div>

            <div className="flex gap-3">
              <button
                className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 flex-1"
                onClick={() => alert('View details for: ' + dataset.name)}
              >
                View Details
              </button>
              <button
                className="border border-blue-600 text-blue-600 px-4 py-2 rounded-md hover:bg-blue-50 flex-1"
                onClick={() => alert('Request sample for: ' + dataset.name)}
              >
                Request Sample
              </button>
            </div>
          </div>
        ))}
      </div>

      {filteredDatasets.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">No datasets found matching your criteria.</p>
          <button
            className="mt-4 text-blue-600 hover:text-blue-800"
            onClick={() => {
              setSearchTerm('');
              setPriceFilter('all');
              setQualityFilter('all');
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
