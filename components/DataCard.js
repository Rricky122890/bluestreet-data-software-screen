export default function DataCard({
  id,
  name,
  description,
  price,
  qualityScore,
  provider,
  records,
  lastUpdated,
}) {
  return (
    <div
      className="bg-white rounded-lg shadow-md p-6 border"
      style={{ borderColor: "#e5e7eb" }}
    >
      <div className="flex justify-between items-start mb-3">
        <h3 className="text-xl font-semibold text-gray-900 mb-2">{name}</h3>
        <div className="text-right">
          <div className="text-2xl font-bold text-green-600">
            ${price.toLocaleString()}
          </div>
          <div className="text-sm text-gray-500">one-time</div>
        </div>
      </div>

      <p className="text-gray-600 mb-4">{description}</p>

      <div className="grid grid-cols-2 gap-4 mb-4">
        <div>
          <span className="text-sm text-gray-500">Provider:</span>
          <div className="font-medium">{provider}</div>
        </div>
        <div>
          <span className="text-sm text-gray-500">Records:</span>
          <div className="font-medium">{records.toLocaleString()}</div>
        </div>
        <div>
          <span className="text-sm text-gray-500">Quality Score:</span>
          <div className="font-medium">
            <span
              style={{
                color:
                  qualityScore >= 90
                    ? "#059669"
                    : qualityScore >= 80
                    ? "#d97706"
                    : "#dc2626",
              }}
            >
              {qualityScore}/100
            </span>
          </div>
        </div>
        <div>
          <span className="text-sm text-gray-500">Last Updated:</span>
          <div className="font-medium">{lastUpdated}</div>
        </div>
      </div>

      <div className="flex gap-3">
        <button
          className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 flex-1"
          onClick={() => alert("View details for: " + name)}
        >
          View Details
        </button>
        <button
          className="border border-blue-600 text-blue-600 px-4 py-2 rounded-md hover:bg-blue-50 flex-1"
          onClick={() => alert("Request sample for: " + name)}
        >
          Request Sample
        </button>
      </div>
    </div>
  );
}
