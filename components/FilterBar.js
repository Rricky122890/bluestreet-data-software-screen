export default function FilterBar({
  searchTerm,
  setSearchTerm,
  priceFilter,
  setPriceFilter,
  qualityFilter,
  setQualityFilter,
  sortBy,
  setSortBy,
  onClearFilters,
}) {
  return (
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
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full p-3 border border-gray-300 rounded-lg"
          style={{ fontSize: "16px" }}
        />
      </div>

      {/* Filters + Sort */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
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

        {/* Sort Filter */}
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

        {/* Clear Filters */}
        <div className="flex items-end">
          <button
            onClick={onClearFilters}
            className="text-sm text-blue-600 hover:text-blue-800 w-full border border-blue-200 rounded-md py-2"
          >
            Clear Filters
          </button>
        </div>
      </div>
    </div>
  );
}
