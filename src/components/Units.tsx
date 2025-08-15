import React from "react";

const Units: React.FC = () => {
  return (
    <div className="flex flex-col flex-1 p-8">
      {/* Header */}
      <h1 className="text-2xl font-semibold mb-6">Add Units</h1>

      {/* Step Indicator */}
      <div className="flex items-center space-x-2 mb-6">
        <div className="flex items-center space-x-2">
          <div className="w-6 h-6 rounded-full bg-blue-600 text-white flex items-center justify-center text-sm">
            1
          </div>
          <span className="font-medium text-blue-600">Unit Details</span>
        </div>
        <div className="flex-1 h-0.5 bg-gray-200"></div>
      </div>

      {/* Form Card */}
      <div className="bg-white rounded-lg border border-gray-200 p-6 w-full max-w-3xl">
        <h2 className="text-lg font-semibold mb-4">Unit Details</h2>
        <form className="grid grid-cols-2 gap-6">
          {/* Row 1 */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Unit Category
            </label>
            <select className="w-full border-gray-300 rounded-md shadow-sm focus:border-blue-500 focus:ring-blue-500">
              <option>Residential</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Unit Type
            </label>
            <select className="w-full border-gray-300 rounded-md shadow-sm focus:border-blue-500 focus:ring-blue-500">
              <option>Apartment</option>
            </select>
          </div>

          {/* Row 2 */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Property
            </label>
            <select className="w-full border-gray-300 rounded-md shadow-sm focus:border-blue-500 focus:ring-blue-500">
              <option>Property 1</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Unit Beds
            </label>
            <select className="w-full border-gray-300 rounded-md shadow-sm focus:border-blue-500 focus:ring-blue-500">
              <option>01</option>
            </select>
          </div>

          {/* Row 3 */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Unit Number
            </label>
            <input
              type="text"
              className="w-full border-gray-300 rounded-md shadow-sm focus:border-blue-500 focus:ring-blue-500"
              placeholder="01"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Baths
            </label>
            <select className="w-full border-gray-300 rounded-md shadow-sm focus:border-blue-500 focus:ring-blue-500">
              <option>No. of Baths</option>
            </select>
          </div>

          {/* Row 4 */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              No of Parkings
            </label>
            <select className="w-full border-gray-300 rounded-md shadow-sm focus:border-blue-500 focus:ring-blue-500">
              <option>No. of Parkings</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Parking No
            </label>
            <input
              type="text"
              className="w-full border-gray-300 rounded-md shadow-sm focus:border-blue-500 focus:ring-blue-500"
              placeholder="01"
            />
          </div>

          {/* Row 5 */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Title Deed
            </label>
            <input
              type="text"
              className="w-full border-gray-300 rounded-md shadow-sm focus:border-blue-500 focus:ring-blue-500"
              placeholder="01"
            />
          </div>
        </form>
      </div>

      {/* Navigation Buttons */}
      <div className="flex justify-end mt-6 space-x-2">
        <button
          type="button"
          className="px-4 py-2 border border-gray-300 rounded-md shadow-sm hover:bg-gray-50"
        >
          &lt;
        </button>
        <button
          type="submit"
          className="px-6 py-2 bg-blue-600 text-white rounded-md shadow-sm hover:bg-blue-700"
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default Units;
