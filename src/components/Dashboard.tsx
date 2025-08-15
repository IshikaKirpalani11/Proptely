import React, { useState, useEffect } from 'react';
import { api } from '../utils/api';
import { Building2, Users, FileText, Home } from 'lucide-react';

interface Stats {
  totalProperties: number;
  totalUnits: number;
  occupiedUnits: number;
  totalTenants: number;
  totalLeases: number;
  totalOwners: number;
}

export default function Dashboard() {
  const [stats, setStats] = useState<Stats>({
    totalProperties: 0,
    totalUnits: 0,
    occupiedUnits: 0,
    totalTenants: 0,
    totalLeases: 0,
    totalOwners: 0,
  });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [properties, units, tenants, leases, owners] = await Promise.all([
          api.getProperties(),
          api.getUnits(),
          api.getTenants(),
          api.getLeases(),
          api.getOwners(),
        ]);

        setStats({
          totalProperties: properties.length,
          totalUnits: units.length,
          occupiedUnits: units.filter((unit: any) => unit.status === 'Occupied').length,
          totalTenants: tenants.length,
          totalLeases: leases.length,
          totalOwners: owners.length,
        });
      } catch (error) {
        console.error('Error fetching stats:', error);
      }
    };

    fetchStats();
  }, []);

  const cards = [
    {
      title: 'Total Properties',
      value: stats.totalProperties,
      icon: Building2,
      color: 'bg-blue-500',
    },
    {
      title: 'Total Units',
      value: stats.totalUnits,
      icon: Home,
      color: 'bg-green-500',
    },
    {
      title: 'Occupied Units',
      value: stats.occupiedUnits,
      icon: Home,
      color: 'bg-yellow-500',
    },
    {
      title: 'Total Tenants',
      value: stats.totalTenants,
      icon: Users,
      color: 'bg-purple-500',
    },
    {
      title: 'Active Leases',
      value: stats.totalLeases,
      icon: FileText,
      color: 'bg-indigo-500',
    },
    {
      title: 'Total Owners',
      value: stats.totalOwners,
      icon: Users,
      color: 'bg-pink-500',
    },
  ];

  const occupancyRate = stats.totalUnits > 0 ? (stats.occupiedUnits / stats.totalUnits) * 100 : 0;

  return (
    <div className="p-6">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600">Overview of your leasing management system</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        {cards.map((card, index) => {
          const Icon = card.icon;
          return (
            <div key={index} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <div className="flex items-center">
                <div className={`${card.color} p-3 rounded-lg`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">{card.title}</p>
                  <p className="text-2xl font-bold text-gray-900">{card.value}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Occupancy Rate</h3>
        <div className="flex items-center">
          <div className="flex-1">
            <div className="w-full bg-gray-200 rounded-full h-4">
              <div
                className="bg-blue-600 h-4 rounded-full transition-all duration-300"
                style={{ width: `${occupancyRate}%` }}
              ></div>
            </div>
          </div>
          <div className="ml-4">
            <span className="text-2xl font-bold text-gray-900">
              {occupancyRate.toFixed(1)}%
            </span>
          </div>
        </div>
        <p className="text-sm text-gray-600 mt-2">
          {stats.occupiedUnits} of {stats.totalUnits} units occupied
        </p>
      </div>
    </div>
  );
}