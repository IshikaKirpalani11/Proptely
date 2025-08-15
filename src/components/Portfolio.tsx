import React, { useState, useEffect } from 'react';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import { Plus, Building2, Home, Car } from 'lucide-react';
import { api } from '../utils/api';

interface Property {
  id: number;
  property_type: string;
  property_stage: string;
  property_name: string;
  building_number: string;
  plot_number: string;
  title_deed: string;
  number_of_floors: number;
  plot_size: string;
  created_at: string;
}

interface Unit {
  id: number;
  property_id: number;
  unit_number: string;
  unit_type: string;
  status: string;
  property_name: string;
  created_at: string;
}

function PropertyForm({ onSave }: { onSave: () => void }) {
  const [formData, setFormData] = useState({
    property_type: 'Residential',
    property_stage: 'Off Plan',
    property_name: '',
    building_number: '',
    plot_number: '',
    title_deed: 'Act of Bartha',
    number_of_floors: 1,
    plot_size: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.createProperty(formData);
      onSave();
      setFormData({
        property_type: 'Residential',
        property_stage: 'Off Plan',
        property_name: '',
        building_number: '',
        plot_number: '',
        title_deed: 'Act of Bartha',
        number_of_floors: 1,
        plot_size: '',
      });
    } catch (error) {
      console.error('Error creating property:', error);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200">
      <div className="px-6 py-4 border-b border-gray-200">
        <h2 className="text-xl font-semibold text-gray-900">Add Properties</h2>
      </div>

      <div className="p-6">
        <div className="flex items-center mb-6">
          <div className="flex items-center justify-center w-8 h-8 bg-blue-600 text-white rounded-full text-sm font-semibold mr-4">
            1
          </div>
          <h3 className="text-lg font-medium text-gray-900">Property Details</h3>
          <div className="flex-1 ml-4 h-px bg-gray-300"></div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <h4 className="text-md font-medium text-gray-900 mb-4">Properties Details</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Property Type</label>
                <select
                  value={formData.property_type}
                  onChange={(e) => setFormData({ ...formData, property_type: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="Residential">Residential</option>
                  <option value="Commercial">Commercial</option>
                  <option value="Industrial">Industrial</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Property Stage</label>
                <select
                  value={formData.property_stage}
                  onChange={(e) => setFormData({ ...formData, property_stage: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="Off Plan">Off Plan</option>
                  <option value="Under Construction">Under Construction</option>
                  <option value="Ready">Ready</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Property Name</label>
                <input
                  type="text"
                  required
                  value={formData.property_name}
                  onChange={(e) => setFormData({ ...formData, property_name: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Building Number</label>
                <input
                  type="text"
                  value={formData.building_number}
                  onChange={(e) => setFormData({ ...formData, building_number: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Plot Number</label>
                <input
                  type="text"
                  value={formData.plot_number}
                  onChange={(e) => setFormData({ ...formData, plot_number: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Title Deed</label>
                <select
                  value={formData.title_deed}
                  onChange={(e) => setFormData({ ...formData, title_deed: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="Act of Bartha">Act of Bartha</option>
                  <option value="Title Deed">Title Deed</option>
                  <option value="Other">Other</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Number of Floors</label>
                <input
                  type="number"
                  min="1"
                  value={formData.number_of_floors}
                  onChange={(e) => setFormData({ ...formData, number_of_floors: parseInt(e.target.value) })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Plot Size</label>
                <input
                  type="text"
                  value={formData.plot_size}
                  onChange={(e) => setFormData({ ...formData, plot_size: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
          </div>

          <div className="flex justify-end pt-6">
            <button
              type="submit"
              className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
            >
              Next
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

function PropertiesList() {
  const [properties, setProperties] = useState<Property[]>([]);

  const loadProperties = async () => {
    try {
      const data = await api.getProperties();
      setProperties(data);
    } catch (error) {
      console.error('Error loading properties:', error);
    }
  };

  useEffect(() => {
    loadProperties();
  }, []);

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200">
      <div className="px-6 py-4 border-b border-gray-200">
        <h2 className="text-xl font-semibold text-gray-900">Properties</h2>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Property Name</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Type</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Stage</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Floors</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Created</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {properties.map((property) => (
              <tr key={property.id}>
                <td className="px-6 py-4 whitespace-nowrap font-medium text-gray-900">
                  {property.property_name}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-gray-500">{property.property_type}</td>
                <td className="px-6 py-4 whitespace-nowrap text-gray-500">{property.property_stage}</td>
                <td className="px-6 py-4 whitespace-nowrap text-gray-500">{property.number_of_floors}</td>
                <td className="px-6 py-4 whitespace-nowrap text-gray-500">
                  {new Date(property.created_at).toLocaleDateString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function UnitsList() {
  const [units, setUnits] = useState<Unit[]>([]);

  const loadUnits = async () => {
    try {
      const data = await api.getUnits();
      setUnits(data);
    } catch (error) {
      console.error('Error loading units:', error);
    }
  };

  useEffect(() => {
    loadUnits();
  }, []);

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200">
      <div className="px-6 py-4 border-b border-gray-200">
        <h2 className="text-xl font-semibold text-gray-900">Units</h2>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Unit Number</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Property</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Type</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {units.map((unit) => (
              <tr key={unit.id}>
                <td className="px-6 py-4 whitespace-nowrap font-medium text-gray-900">
                  {unit.unit_number}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-gray-500">{unit.property_name}</td>
                <td className="px-6 py-4 whitespace-nowrap text-gray-500">{unit.unit_type}</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                    unit.status === 'Available' 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-red-100 text-red-800'
                  }`}>
                    {unit.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default function Portfolio() {
  const location = useLocation();

  const navigation = [
    { name: 'Properties', href: '/portfolio/properties', icon: Building2 },
    { name: 'Units', href: '/portfolio/units', icon: Home },
    { name: 'Parkings', href: '/portfolio/parkings', icon: Car },
  ];

  return (
    <div className="flex h-full">
      {/* Sidebar */}
      <div className="w-64 bg-white border-r border-gray-200">
        <div className="p-4">
          <h2 className="text-lg font-semibold text-gray-900">Portfolio</h2>
        </div>
        <nav className="px-4 space-y-1">
          {navigation.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.href;
            return (
              <Link
                key={item.name}
                to={item.href}
                className={`flex items-center px-3 py-2 text-sm rounded-lg ${
                  isActive
                    ? 'bg-blue-50 text-blue-700'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                }`}
              >
                <Icon className="w-4 h-4 mr-3" />
                {item.name}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Main content */}
      <div className="flex-1 p-6">
        <Routes>
          <Route path="/" element={<PropertiesList />} />
          <Route path="/properties" element={<PropertiesList />} />
          <Route path="/properties/new" element={<PropertyForm onSave={() => {}} />} />
          <Route path="/units" element={<UnitsList />} />
        </Routes>

        {/* Quick action button */}
        <div className="fixed bottom-6 right-6">
          <Link
            to="/portfolio/properties/new"
            className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 shadow-lg"
          >
            <Plus className="w-4 h-4 mr-2" />
            New Property
          </Link>
        </div>
      </div>
    </div>
  );
}