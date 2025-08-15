import React, { useState, useEffect } from 'react';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import { Plus, FileText, Calendar, DollarSign } from 'lucide-react';
import { api } from '../utils/api';

interface Lease {
  id: number;
  tenant_name: string;
  unit_number: string;
  property_name: string;
  start_date: string;
  monthly_rent: number;
  contract_type: string;
  status: string;
  created_at: string;
}

interface Tenant {
  id: number;
  first_name: string;
  last_name: string;
}

interface Unit {
  id: number;
  property_id: number;
  unit_number: string;
  status: string;
  property_name: string;
}

function LeaseForm({ onSave }: { onSave: () => void }) {
  const [formData, setFormData] = useState({
    tenant_id: '',
    unit_id: '',
    property_id: '',
    start_date: '',
    monthly_rent: '',
    contract_type: 'Annual',
  });

  const [tenants, setTenants] = useState<Tenant[]>([]);
  const [units, setUnits] = useState<Unit[]>([]);

  useEffect(() => {
    const loadData = async () => {
      try {
        const [tenantsData, unitsData] = await Promise.all([
          api.getTenants(),
          api.getUnits(),
        ]);
        setTenants(tenantsData);
        setUnits(unitsData.filter((unit: Unit) => unit.status === 'Available'));
      } catch (error) {
        console.error('Error loading data:', error);
      }
    };
    loadData();
  }, []);

  const handleUnitChange = (unitId: string) => {
    const selectedUnit = units.find(unit => unit.id.toString() === unitId);
    setFormData({
      ...formData,
      unit_id: unitId,
      property_id: selectedUnit ? selectedUnit.property_id.toString() : '',
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.createLease({
        ...formData,
        tenant_id: parseInt(formData.tenant_id),
        unit_id: parseInt(formData.unit_id),
        property_id: parseInt(formData.property_id),
        monthly_rent: parseFloat(formData.monthly_rent),
      });
      onSave();
      setFormData({
        tenant_id: '',
        unit_id: '',
        property_id: '',
        start_date: '',
        monthly_rent: '',
        contract_type: 'Annual',
      });
    } catch (error) {
      console.error('Error creating lease:', error);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200">
      <div className="px-6 py-4 border-b border-gray-200">
        <h2 className="text-xl font-semibold text-gray-900">Create New Lease</h2>
      </div>

      <form onSubmit={handleSubmit} className="p-6 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Select Tenant</label>
            <select
              required
              value={formData.tenant_id}
              onChange={(e) => setFormData({ ...formData, tenant_id: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Choose a tenant...</option>
              {tenants.map((tenant) => (
                <option key={tenant.id} value={tenant.id}>
                  {tenant.first_name} {tenant.last_name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Select Unit</label>
            <select
              required
              value={formData.unit_id}
              onChange={(e) => handleUnitChange(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Choose a unit...</option>
              {units.map((unit) => (
                <option key={unit.id} value={unit.id}>
                  {unit.property_name} - {unit.unit_number}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Start Date</label>
            <input
              type="date"
              required
              value={formData.start_date}
              onChange={(e) => setFormData({ ...formData, start_date: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Monthly Rent (AED)</label>
            <input
              type="number"
              step="0.01"
              required
              value={formData.monthly_rent}
              onChange={(e) => setFormData({ ...formData, monthly_rent: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Contract Type</label>
          <select
            value={formData.contract_type}
            onChange={(e) => setFormData({ ...formData, contract_type: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="Annual">Annual</option>
            <option value="Monthly">Monthly</option>
            <option value="Quarterly">Quarterly</option>
          </select>
        </div>

        <div className="flex justify-end space-x-4 pt-6">
          <button
            type="button"
            className="px-6 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
          >
            Create Lease
          </button>
        </div>
      </form>
    </div>
  );
}

function LeasesList() {
  const [leases, setLeases] = useState<Lease[]>([]);

  const loadLeases = async () => {
    try {
      const data = await api.getLeases();
      setLeases(data); // we keep the backend call exactly as-is
    } catch (error) {
      console.error("Error loading leases:", error);
    }
  };

  useEffect(() => {
    loadLeases();
  }, []);

  // ---------- Dumb demo data purely for visuals (no backend changes) ----------
  const months = ["Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  // Invoiced, Received, Receivable (to mirror screenshot legend)
  const chartData = [
    { m: "Jun", invoiced: 120, received: 80, receivable: 40 },
    { m: "Jul", invoiced: 140, received: 110, receivable: 30 },
    { m: "Aug", invoiced: 100, received: 70, receivable: 30 },
    { m: "Sep", invoiced: 160, received: 120, receivable: 40 },
    { m: "Oct", invoiced: 130, received: 90, receivable: 40 },
    { m: "Nov", invoiced: 150, received: 100, receivable: 50 },
    { m: "Dec", invoiced: 170, received: 130, receivable: 40 },
  ];
  const maxY = Math.max(
    ...chartData.flatMap((d) => [d.invoiced, d.received, d.receivable])
  );

  // tiny helper to render an info dot like in the screenshot
  const InfoDot = () => (
    <span className="ml-2 inline-flex h-5 w-5 items-center justify-center rounded bg-cyan-100 text-cyan-600 text-xs font-semibold">
      i
    </span>
  );

  // label/value row for the right “Lease Information” card
  const InfoRow = ({ label, value }: { label: string; value: React.ReactNode }) => (
    <div className="grid grid-cols-2 gap-3 py-2 border-b last:border-b-0">
      <div className="text-gray-500 text-sm">{label}</div>
      <div className="text-gray-900 text-sm font-medium truncate">{value}</div>
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-[18px] font-semibold text-gray-900">
            Tenant Name | Property | Unit No
          </h1>
          <div className="mt-1 flex items-center gap-2">
            <span className="text-sm text-gray-600">Lease Status</span>
            <span className="inline-flex items-center rounded bg-blue-50 px-2 py-0.5 text-xs font-semibold text-blue-700">
              Active
            </span>
          </div>
        </div>
        <button
          className="inline-flex items-center rounded-md bg-blue-600 px-3 py-2 text-sm font-medium text-white shadow-sm hover:bg-blue-700"
          type="button"
        >
          Action <span className="ml-1">▾</span>
        </button>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200">
        <nav className="flex flex-wrap gap-3 text-sm">
          <button className="rounded-md bg-blue-600 px-3 py-1.5 font-semibold text-white">
            Overview
          </button>
          {[
            "Residents",
            "Units",
            "Financials",
            "Requests/WO",
            "Checks",
            "Attachments",
            "Communications",
            "Legal",
            "Notes",
          ].map((t) => (
            <button
              key={t}
              className="rounded-md border border-gray-200 px-3 py-1.5 font-medium text-gray-700 hover:bg-gray-50"
            >
              {t}
            </button>
          ))}
        </nav>
      </div>

      {/* Rental Snapshot */}
      <div>
        <div className="mb-3 flex items-center">
          <h2 className="text-[15px] font-semibold text-gray-900">Rental Snapshot</h2>
          <InfoDot />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { title: "Contract Value", value: "1.1m", tone: "blue" },
            { title: "Rent Income", value: "1.1m", tone: "blue" },
            { title: "Received", value: "111,111", tone: "blue" },
            { title: "Receivable", value: "111,111", tone: "blue" },
            { title: "Unearned", value: "111,111", tone: "red" },
            { title: "Upcoming Invoices", value: "1.1m", tone: "blue" },
            { title: "Liability", value: "111,111", tone: "red" },
            { title: "Overdues", value: "111,111", tone: "red" },
          ].map((c) => (
            <div
              key={c.title}
              className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm"
            >
              <div className="flex items-start justify-between">
                <div>
                  <p
                    className={`text-sm font-semibold ${
                      c.tone === "red" ? "text-red-600" : "text-blue-600"
                    }`}
                  >
                    {c.title}
                  </p>
                  <p className="mt-2 text-xl font-bold text-gray-900">{c.value}</p>
                </div>
                <InfoDot />
              </div>
              <p className="mt-1 text-[12px] text-gray-500">
                {/* small helper text to mimic the screenshot */}
                {c.title === "Contract Value" &&
                  "Total expected income from lease"}
                {c.title === "Rent Income" &&
                  "Amount billed in defined period"}
                {c.title === "Received" &&
                  "Amount received during defined period"}
                {c.title === "Receivable" &&
                  "Amount payable during the period"}
                {c.title === "Unearned" &&
                  "Balance during the defined period"}
                {c.title === "Upcoming Invoices" &&
                  "Scheduled invoices in defined period"}
                {c.title === "Liability" &&
                  "Amount held towards security"}
                {c.title === "Overdues" &&
                  "Unpaid amounts during the defined period"}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Financial Stats + Lease Information */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Quick Financial Stats (SVG bar chart – no extra deps) */}
        <div className="col-span-2 rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
          <div className="mb-3 flex items-center justify-between">
            <div>
              <h3 className="text-[15px] font-semibold text-gray-900">
                Quick Financials Stats
              </h3>
              <p className="text-xs text-gray-500">Jun 01, 2024 – Dec 01, 2024</p>
            </div>
            <div className="flex items-center gap-4 text-xs">
              <div className="flex items-center gap-1">
                <span className="inline-block h-3 w-3 rounded bg-blue-500" /> Invoiced
              </div>
              <div className="flex items-center gap-1">
                <span className="inline-block h-3 w-3 rounded bg-cyan-500" /> Received
              </div>
              <div className="flex items-center gap-1">
                <span className="inline-block h-3 w-3 rounded bg-indigo-300" /> Receivable
              </div>
              <InfoDot />
            </div>
          </div>

         {/* Chart Area */}
<div className="relative h-80 w-full flex justify-center">
  <svg viewBox="0 0 700 280" className="h-full">
    {/* grid lines */}
    {[0, 0.25, 0.5, 0.75, 1].map((t) => (
      <line
        key={t}
        x1="40"
        x2="680"
        y1={250 - 220 * t + 10}
        y2={250 - 220 * t + 10}
        stroke="#E5E7EB"
        strokeWidth="1"
      />
    ))}
               {/* axes */}
    <line x1="40" y1="260" x2="680" y2="260" stroke="#9CA3AF" strokeWidth="1.5" />
    <line x1="40" y1="30" x2="40" y2="260" stroke="#9CA3AF" strokeWidth="1.5" />

              {/* bars */}
              {chartData.map((d, i) => {
                const groupX = 60 + i * ((640) / (months.length)) ; // spacing per group
                const bw = 16; // bar width
                const scale = (v: number) => (v / maxY) * 160; // bar height scale

                const invH = scale(d.invoiced);
                const recH = scale(d.received);
                const dueH = scale(d.receivable);

                return (
                  <g key={d.m}>
                    {/* invoiced (blue) */}
                    <rect
                      x={groupX}
                      y={210 - invH}
                      width={bw}
                      height={invH}
                      rx="3"
                      fill="#3B82F6"
                    />
                    {/* received (cyan) */}
                    <rect
                      x={groupX + bw + 4}
                      y={210 - recH}
                      width={bw}
                      height={recH}
                      rx="3"
                      fill="#06B6D4"
                    />
                    {/* receivable (indigo-300) */}
                    <rect
                      x={groupX + 2 * (bw + 4)}
                      y={210 - dueH}
                      width={bw}
                      height={dueH}
                      rx="3"
                      fill="#A5B4FC"
                    />
                    {/* month label */}
                    <text
                      x={groupX + bw + 10}
                      y={220}
                      fontSize="10"
                      textAnchor="middle"
                      fill="#6B7280"
                    >
                      {d.m}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        </div>

        {/* Lease Information */}
        <div className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
          <div className="mb-3 flex items-center">
            <h3 className="text-[15px] font-semibold text-gray-900">Lease Information</h3>
            <InfoDot />
          </div>
          <div className="divide-y">
            <InfoRow label="Tenant Name" value="V23" />
            <InfoRow label="Owner Name" value={<a className="text-blue-600 hover:underline" href="#!">Studio - 01 Bed</a>} />
            <InfoRow label="Unit" value={<a className="text-blue-600 hover:underline" href="#!">Studio_01_Unit</a>} />
            <InfoRow label="Property" value="Arabian test property" />
            <InfoRow label="Total Rent" value="AED 1,000.0" />
            <InfoRow label="Payment Cycle" value="N/A" />
            <InfoRow label="Contract Type" value="Fixed" />
            <InfoRow label="No. of Occupants" value="0" />
            <InfoRow label="Start Date" value="06 Dec 2005" />
            <InfoRow label="End Date" value="06 Dec 2005" />
            <InfoRow label="No. of Payments" value="0" />
            <InfoRow label="Short Term" value="No" />
            <InfoRow label="Remarks" value="None" />
            <InfoRow label="Contract Signature by Tenant" value="Yes" />
            <InfoRow label="Contract Signature by Owner" value="Yes" />
          </div>
        </div>
      </div>

      {/* Commission Snapshot */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
          <div className="mb-3 flex items-center">
            <h3 className="text-[15px] font-semibold text-gray-900">Commission Snapshot</h3>
            <InfoDot />
          </div>
          <p className="mb-2 text-sm font-medium text-gray-700">Commission From Owner</p>
          {["Agent 1", "Agent 2", "Agent 3"].map((a, i) => (
            <div key={a} className="mb-3">
              <div className="mb-1 flex justify-between text-xs text-gray-500">
                <span>{a}</span>
                <span>{(i + 1) * 25}%</span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded bg-gray-100">
                <div
                  className="h-2 rounded bg-blue-500"
                  style={{ width: `${(i + 1) * 25}%` }}
                />
              </div>
            </div>
          ))}
        </div>

        <div className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
          <div className="mb-8" />
          <p className="mb-2 text-sm font-medium text-gray-700">Commission from Tenant</p>
          {["Agent 1", "Agent 2", "Agent 3"].map((a, i) => (
            <div key={a} className="mb-3">
              <div className="mb-1 flex justify-between text-xs text-gray-500">
                <span>{a}</span>
                <span>{(i + 1) * 20}%</span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded bg-gray-100">
                <div
                  className="h-2 rounded bg-cyan-500"
                  style={{ width: `${(i + 1) * 20}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}


export default function Leases() {
  const location = useLocation();

  return (
    <div className="p-6">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Lease Management</h1>
          <p className="text-gray-600">Manage all your property leases</p>
        </div>
        <Link
          to="/leases/new"
          className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
        >
          <Plus className="w-4 h-4 mr-2" />
          New Lease
        </Link>
      </div>

      <Routes>
        <Route path="/" element={<LeasesList />} />
        <Route path="/new" element={<LeaseForm onSave={() => {}} />} />
      </Routes>
    </div>
  );
}