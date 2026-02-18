'use client'

import { useState } from 'react'

type PropositionTab = 1 | 2 | 3

export default function CustomerIntelligenceDatabase() {
  const [activeTab, setActiveTab] = useState<PropositionTab>(1)

  const sampleRows = Array.from({ length: 11 }, (_, i) => i + 1)

  // ─── Proposition 1 Table ───
  const renderProposition1Table = () => (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse text-[11px]" style={{ minWidth: '1600px' }}>
        <thead>
          {/* Top-level group headers */}
          <tr>
            <th
              colSpan={8}
              className="border border-gray-400 px-2 py-3 text-center font-bold text-black"
              style={{ backgroundColor: '#FDDCB5' }}
            >
              Company &amp; Facility Identification
            </th>
            <th
              colSpan={5}
              className="border border-gray-400 px-2 py-3 text-center font-bold text-black"
              style={{ backgroundColor: '#B8D4E8' }}
            >
              Decision-Maker Contact Details
            </th>
          </tr>
          {/* Second-level sub-group headers */}
          <tr>
            <th
              colSpan={4}
              className="border border-gray-400 px-2 py-2 text-center font-semibold text-black"
              style={{ backgroundColor: '#FDE9D0' }}
            >
              Corporate Details
            </th>
            <th
              colSpan={4}
              className="border border-gray-400 px-2 py-2 text-center font-semibold text-black"
              style={{ backgroundColor: '#FDE9D0' }}
            >
              Facility-Level Details
            </th>
            <th
              colSpan={5}
              className="border border-gray-400 px-2 py-2 text-center font-semibold text-black"
              style={{ backgroundColor: '#D0E4F0' }}
            >
              &nbsp;
            </th>
          </tr>
          {/* Column headers */}
          <tr>
            {/* Corporate Details columns */}
            <th className="border border-gray-400 px-2 py-2 text-center font-bold text-black whitespace-normal" style={{ backgroundColor: '#FFF3E0', minWidth: '120px' }}>
              Company Name<br />(Parent Company)
            </th>
            <th className="border border-gray-400 px-2 py-2 text-center font-bold text-black whitespace-normal" style={{ backgroundColor: '#FFF3E0', minWidth: '90px' }}>
              Year of<br />Establishment
            </th>
            <th className="border border-gray-400 px-2 py-2 text-center font-bold text-black whitespace-normal" style={{ backgroundColor: '#FFF3E0', minWidth: '100px' }}>
              Headquarters
            </th>
            <th className="border border-gray-400 px-2 py-2 text-center font-bold text-black whitespace-normal" style={{ backgroundColor: '#FFF3E0', minWidth: '120px' }}>
              Ownership Type<br />(Private / Public /<br />PE-backed /<br />Subsidiary)
            </th>
            {/* Facility-Level Details columns */}
            <th className="border border-gray-400 px-2 py-2 text-center font-bold text-black whitespace-normal" style={{ backgroundColor: '#FFF3E0', minWidth: '100px' }}>
              Facility<br />Location<br />(City, State)
            </th>
            <th className="border border-gray-400 px-2 py-2 text-center font-bold text-black whitespace-normal" style={{ backgroundColor: '#FFF3E0', minWidth: '100px' }}>
              No. of U.S.<br />Cold Storage<br />Sites
            </th>
            <th className="border border-gray-400 px-2 py-2 text-center font-bold text-black whitespace-normal" style={{ backgroundColor: '#FFF3E0', minWidth: '120px' }}>
              Facility Type<br />(3PL / Food DC /<br />Frozen / Pharma /<br />Grocery)
            </th>
            <th className="border border-gray-400 px-2 py-2 text-center font-bold text-black whitespace-normal" style={{ backgroundColor: '#FFF3E0', minWidth: '140px' }}>
              Temperature<br />Type<br />(Refrigerated<br />(0–10°C), Freezer<br />(-18°C and below)<br />Multi-<br />temperature)
            </th>
            {/* Decision-Maker Contact Details columns */}
            <th className="border border-gray-400 px-2 py-2 text-center font-bold text-black whitespace-normal" style={{ backgroundColor: '#D0E4F0', minWidth: '100px' }}>
              Name
            </th>
            <th className="border border-gray-400 px-2 py-2 text-center font-bold text-black whitespace-normal" style={{ backgroundColor: '#D0E4F0', minWidth: '100px' }}>
              Designation
            </th>
            <th className="border border-gray-400 px-2 py-2 text-center font-bold text-black whitespace-normal" style={{ backgroundColor: '#D0E4F0', minWidth: '100px' }}>
              Email
            </th>
            <th className="border border-gray-400 px-2 py-2 text-center font-bold text-black whitespace-normal" style={{ backgroundColor: '#D0E4F0', minWidth: '100px' }}>
              Phone /<br />Mobile
            </th>
            <th className="border border-gray-400 px-2 py-2 text-center font-bold text-black whitespace-normal" style={{ backgroundColor: '#D0E4F0', minWidth: '100px' }}>
              LinkedIn<br />Address
            </th>
          </tr>
        </thead>
        <tbody>
          {sampleRows.map((num, index) => (
            <tr key={num} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
              <td className="border border-gray-300 px-2 py-2 text-black text-center">Customer {num}</td>
              <td className="border border-gray-300 px-2 py-2 text-black text-center">xx</td>
              <td className="border border-gray-300 px-2 py-2 text-black text-center">xx</td>
              <td className="border border-gray-300 px-2 py-2 text-black text-center">xx</td>
              <td className="border border-gray-300 px-2 py-2 text-black text-center">xx</td>
              <td className="border border-gray-300 px-2 py-2 text-black text-center">xx</td>
              <td className="border border-gray-300 px-2 py-2 text-black text-center">xx</td>
              <td className="border border-gray-300 px-2 py-2 text-black text-center">xx</td>
              {/* Separator gap before Decision-Maker */}
              <td className="border border-gray-300 px-2 py-2 text-black text-center">xx</td>
              <td className="border border-gray-300 px-2 py-2 text-black text-center">xx</td>
              <td className="border border-gray-300 px-2 py-2 text-black text-center">xx</td>
              <td className="border border-gray-300 px-2 py-2 text-black text-center">xx</td>
              <td className="border border-gray-300 px-2 py-2 text-black text-center">xx</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )

  // ─── Proposition 2 Table (Proposition 1 + Automation Fit & Warehouse Profile) ───
  const renderProposition2Table = () => (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse text-[11px]" style={{ minWidth: '2800px' }}>
        <thead>
          {/* Top-level group headers */}
          <tr>
            <th
              colSpan={8}
              className="border border-gray-400 px-2 py-3 text-center font-bold text-black"
              style={{ backgroundColor: '#FDDCB5' }}
            >
              Company &amp; Facility Identification
            </th>
            <th
              colSpan={5}
              className="border border-gray-400 px-2 py-3 text-center font-bold text-black"
              style={{ backgroundColor: '#B8D4E8' }}
            >
              Decision-Maker Contact Details
            </th>
            <th
              colSpan={7}
              className="border border-gray-400 px-2 py-3 text-center font-bold text-black"
              style={{ backgroundColor: '#A8DCD1' }}
            >
              Automation Fit &amp; Warehouse Profile
            </th>
          </tr>
          {/* Second-level sub-group headers */}
          <tr>
            <th
              colSpan={4}
              className="border border-gray-400 px-2 py-2 text-center font-semibold text-black"
              style={{ backgroundColor: '#FDE9D0' }}
            >
              Corporate Details
            </th>
            <th
              colSpan={4}
              className="border border-gray-400 px-2 py-2 text-center font-semibold text-black"
              style={{ backgroundColor: '#FDE9D0' }}
            >
              Facility-Level Details
            </th>
            <th
              colSpan={5}
              className="border border-gray-400 px-2 py-2 text-center font-semibold text-black"
              style={{ backgroundColor: '#D0E4F0' }}
            >
              &nbsp;
            </th>
            <th
              colSpan={4}
              className="border border-gray-400 px-2 py-2 text-center font-semibold text-black"
              style={{ backgroundColor: '#C2E8E0' }}
            >
              Warehouse Profile Indicators
            </th>
            <th
              colSpan={3}
              className="border border-gray-400 px-2 py-2 text-center font-semibold text-black"
              style={{ backgroundColor: '#C2E8E0' }}
            >
              Automation Opportunity Mapping (Product Alignment)
            </th>
          </tr>
          {/* Column headers */}
          <tr>
            {/* Corporate Details */}
            <th className="border border-gray-400 px-2 py-2 text-center font-bold text-black whitespace-normal" style={{ backgroundColor: '#FFF3E0', minWidth: '120px' }}>
              Company Name<br />(Parent Company)
            </th>
            <th className="border border-gray-400 px-2 py-2 text-center font-bold text-black whitespace-normal" style={{ backgroundColor: '#FFF3E0', minWidth: '90px' }}>
              Year of<br />Establishment
            </th>
            <th className="border border-gray-400 px-2 py-2 text-center font-bold text-black whitespace-normal" style={{ backgroundColor: '#FFF3E0', minWidth: '100px' }}>
              Headquarters
            </th>
            <th className="border border-gray-400 px-2 py-2 text-center font-bold text-black whitespace-normal" style={{ backgroundColor: '#FFF3E0', minWidth: '120px' }}>
              Ownership Type<br />(Private / Public /<br />PE-backed /<br />Subsidiary)
            </th>
            {/* Facility-Level Details */}
            <th className="border border-gray-400 px-2 py-2 text-center font-bold text-black whitespace-normal" style={{ backgroundColor: '#FFF3E0', minWidth: '100px' }}>
              Facility<br />Location<br />(City, State)
            </th>
            <th className="border border-gray-400 px-2 py-2 text-center font-bold text-black whitespace-normal" style={{ backgroundColor: '#FFF3E0', minWidth: '100px' }}>
              No. of U.S.<br />Cold Storage<br />Sites
            </th>
            <th className="border border-gray-400 px-2 py-2 text-center font-bold text-black whitespace-normal" style={{ backgroundColor: '#FFF3E0', minWidth: '120px' }}>
              Facility Type<br />(3PL / Food DC /<br />Frozen / Pharma /<br />Grocery)
            </th>
            <th className="border border-gray-400 px-2 py-2 text-center font-bold text-black whitespace-normal" style={{ backgroundColor: '#FFF3E0', minWidth: '140px' }}>
              Temperature<br />Type<br />(Refrigerated<br />(0–10°C), Freezer<br />(-18°C and below)<br />Multi-<br />temperature)
            </th>
            {/* Decision-Maker Contact Details */}
            <th className="border border-gray-400 px-2 py-2 text-center font-bold text-black whitespace-normal" style={{ backgroundColor: '#D0E4F0', minWidth: '100px' }}>
              Name
            </th>
            <th className="border border-gray-400 px-2 py-2 text-center font-bold text-black whitespace-normal" style={{ backgroundColor: '#D0E4F0', minWidth: '100px' }}>
              Designation
            </th>
            <th className="border border-gray-400 px-2 py-2 text-center font-bold text-black whitespace-normal" style={{ backgroundColor: '#D0E4F0', minWidth: '100px' }}>
              Email
            </th>
            <th className="border border-gray-400 px-2 py-2 text-center font-bold text-black whitespace-normal" style={{ backgroundColor: '#D0E4F0', minWidth: '100px' }}>
              Phone /<br />Mobile
            </th>
            <th className="border border-gray-400 px-2 py-2 text-center font-bold text-black whitespace-normal" style={{ backgroundColor: '#D0E4F0', minWidth: '100px' }}>
              LinkedIn<br />Address
            </th>
            {/* Warehouse Profile Indicators */}
            <th className="border border-gray-400 px-2 py-2 text-center font-bold text-black whitespace-normal" style={{ backgroundColor: '#D4F0EA', minWidth: '120px' }}>
              Estimated<br />Facility Size<br />(Sq. Ft. Range)
            </th>
            <th className="border border-gray-400 px-2 py-2 text-center font-bold text-black whitespace-normal" style={{ backgroundColor: '#D4F0EA', minWidth: '130px' }}>
              High-Bay / Vertical<br />Storage Potential<br />(Yes/No/Moderate)
            </th>
            <th className="border border-gray-400 px-2 py-2 text-center font-bold text-black whitespace-normal" style={{ backgroundColor: '#D4F0EA', minWidth: '130px' }}>
              Throughput Intensity<br />Indicator (Low /<br />Medium / High)
            </th>
            <th className="border border-gray-400 px-2 py-2 text-center font-bold text-black whitespace-normal" style={{ backgroundColor: '#D4F0EA', minWidth: '130px' }}>
              SKU Complexity<br />(High SKU / Fast-<br />moving / Bulk Pallet)
            </th>
            {/* Automation Opportunity Mapping */}
            <th className="border border-gray-400 px-2 py-2 text-center font-bold text-black whitespace-normal" style={{ backgroundColor: '#D4F0EA', minWidth: '150px' }}>
              Automation<br />Alignment (AS/RS<br />Potential, Pallet<br />Shuttle Suitability,<br />Conveyor System<br />Relevance)
            </th>
            <th className="border border-gray-400 px-2 py-2 text-center font-bold text-black whitespace-normal" style={{ backgroundColor: '#D4F0EA', minWidth: '120px' }}>
              Retrofit vs New Build<br />Probability
            </th>
            <th className="border border-gray-400 px-2 py-2 text-center font-bold text-black whitespace-normal" style={{ backgroundColor: '#D4F0EA', minWidth: '150px' }}>
              Pain Point<br />Indicators<br />(Labor Pressure,<br />Space Constraint,<br />Energy Sensitivity,<br />Throughput<br />Bottleneck)
            </th>
          </tr>
        </thead>
        <tbody>
          {sampleRows.map((num, index) => (
            <tr key={num} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
              {/* Company & Facility Identification (8 cols) */}
              <td className="border border-gray-300 px-2 py-2 text-black text-center">Customer {num}</td>
              <td className="border border-gray-300 px-2 py-2 text-black text-center">xx</td>
              <td className="border border-gray-300 px-2 py-2 text-black text-center">xx</td>
              <td className="border border-gray-300 px-2 py-2 text-black text-center">xx</td>
              <td className="border border-gray-300 px-2 py-2 text-black text-center">xx</td>
              <td className="border border-gray-300 px-2 py-2 text-black text-center">xx</td>
              <td className="border border-gray-300 px-2 py-2 text-black text-center">xx</td>
              <td className="border border-gray-300 px-2 py-2 text-black text-center">xx</td>
              {/* Decision-Maker Contact Details (5 cols) */}
              <td className="border border-gray-300 px-2 py-2 text-black text-center">xx</td>
              <td className="border border-gray-300 px-2 py-2 text-black text-center">xx</td>
              <td className="border border-gray-300 px-2 py-2 text-black text-center">xx</td>
              <td className="border border-gray-300 px-2 py-2 text-black text-center">xx</td>
              <td className="border border-gray-300 px-2 py-2 text-black text-center">xx</td>
              {/* Automation Fit & Warehouse Profile (7 cols) */}
              <td className="border border-gray-300 px-2 py-2 text-black text-center">xx</td>
              <td className="border border-gray-300 px-2 py-2 text-black text-center">xx</td>
              <td className="border border-gray-300 px-2 py-2 text-black text-center">xx</td>
              <td className="border border-gray-300 px-2 py-2 text-black text-center">xx</td>
              <td className="border border-gray-300 px-2 py-2 text-black text-center">xx</td>
              <td className="border border-gray-300 px-2 py-2 text-black text-center">xx</td>
              <td className="border border-gray-300 px-2 py-2 text-black text-center">xx</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )

  // ─── Proposition 3 Table (Proposition 2 + Buying & Procurement + Expansion & Demand + Strategic Scoring) ───
  const renderProposition3Table = () => (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse text-[11px]" style={{ minWidth: '5200px' }}>
        <thead>
          {/* Top-level group headers */}
          <tr>
            <th
              colSpan={8}
              className="border border-gray-400 px-2 py-3 text-center font-bold text-black"
              style={{ backgroundColor: '#FDDCB5' }}
            >
              Company &amp; Facility Identification
            </th>
            <th
              colSpan={5}
              className="border border-gray-400 px-2 py-3 text-center font-bold text-black"
              style={{ backgroundColor: '#B8D4E8' }}
            >
              Decision-Maker Contact Details
            </th>
            <th
              colSpan={7}
              className="border border-gray-400 px-2 py-3 text-center font-bold text-black"
              style={{ backgroundColor: '#A8DCD1' }}
            >
              Automation Fit &amp; Warehouse Profile
            </th>
            <th
              colSpan={4}
              className="border border-gray-400 px-2 py-3 text-center font-bold text-black"
              style={{ backgroundColor: '#C5B3D9' }}
            >
              Buying &amp; Procurement Insights
            </th>
            <th
              colSpan={4}
              className="border border-gray-400 px-2 py-3 text-center font-bold text-black"
              style={{ backgroundColor: '#B8A9D4' }}
            >
              Expansion &amp; Demand Signals (Sales Trigger Section)
            </th>
            <th
              colSpan={4}
              className="border border-gray-400 px-2 py-3 text-center font-bold text-black"
              style={{ backgroundColor: '#B0D9CE' }}
            >
              Strategic Scoring &amp; Prioritization (Value Add Section)
            </th>
          </tr>
          {/* Second-level sub-group headers */}
          <tr>
            {/* Company & Facility */}
            <th
              colSpan={4}
              className="border border-gray-400 px-2 py-2 text-center font-semibold text-black"
              style={{ backgroundColor: '#FDE9D0' }}
            >
              Corporate Details
            </th>
            <th
              colSpan={4}
              className="border border-gray-400 px-2 py-2 text-center font-semibold text-black"
              style={{ backgroundColor: '#FDE9D0' }}
            >
              Facility-Level Details
            </th>
            {/* Decision-Maker */}
            <th
              colSpan={5}
              className="border border-gray-400 px-2 py-2 text-center font-semibold text-black"
              style={{ backgroundColor: '#D0E4F0' }}
            >
              &nbsp;
            </th>
            {/* Automation Fit */}
            <th
              colSpan={4}
              className="border border-gray-400 px-2 py-2 text-center font-semibold text-black"
              style={{ backgroundColor: '#C2E8E0' }}
            >
              Warehouse Profile Indicators
            </th>
            <th
              colSpan={3}
              className="border border-gray-400 px-2 py-2 text-center font-semibold text-black"
              style={{ backgroundColor: '#C2E8E0' }}
            >
              Automation Opportunity Mapping (Product Alignment)
            </th>
            {/* Buying & Procurement - no sub-group */}
            <th
              colSpan={4}
              className="border border-gray-400 px-2 py-2 text-center font-semibold text-black"
              style={{ backgroundColor: '#D5C8E6' }}
            >
              &nbsp;
            </th>
            {/* Expansion & Demand Signals - no sub-group */}
            <th
              colSpan={4}
              className="border border-gray-400 px-2 py-2 text-center font-semibold text-black"
              style={{ backgroundColor: '#C8BBDB' }}
            >
              &nbsp;
            </th>
            {/* Strategic Scoring - no sub-group */}
            <th
              colSpan={4}
              className="border border-gray-400 px-2 py-2 text-center font-semibold text-black"
              style={{ backgroundColor: '#C2E4D9' }}
            >
              &nbsp;
            </th>
          </tr>
          {/* Column headers */}
          <tr>
            {/* Corporate Details */}
            <th className="border border-gray-400 px-2 py-2 text-center font-bold text-black whitespace-normal" style={{ backgroundColor: '#FFF3E0', minWidth: '120px' }}>
              Company Name<br />(Parent Company)
            </th>
            <th className="border border-gray-400 px-2 py-2 text-center font-bold text-black whitespace-normal" style={{ backgroundColor: '#FFF3E0', minWidth: '90px' }}>
              Year of<br />Establishment
            </th>
            <th className="border border-gray-400 px-2 py-2 text-center font-bold text-black whitespace-normal" style={{ backgroundColor: '#FFF3E0', minWidth: '100px' }}>
              Headquarters
            </th>
            <th className="border border-gray-400 px-2 py-2 text-center font-bold text-black whitespace-normal" style={{ backgroundColor: '#FFF3E0', minWidth: '120px' }}>
              Ownership Type<br />(Private / Public /<br />PE-backed /<br />Subsidiary)
            </th>
            {/* Facility-Level Details */}
            <th className="border border-gray-400 px-2 py-2 text-center font-bold text-black whitespace-normal" style={{ backgroundColor: '#FFF3E0', minWidth: '100px' }}>
              Facility<br />Location<br />(City, State)
            </th>
            <th className="border border-gray-400 px-2 py-2 text-center font-bold text-black whitespace-normal" style={{ backgroundColor: '#FFF3E0', minWidth: '100px' }}>
              No. of U.S.<br />Cold Storage<br />Sites
            </th>
            <th className="border border-gray-400 px-2 py-2 text-center font-bold text-black whitespace-normal" style={{ backgroundColor: '#FFF3E0', minWidth: '120px' }}>
              Facility Type<br />(3PL / Food DC /<br />Frozen / Pharma /<br />Grocery)
            </th>
            <th className="border border-gray-400 px-2 py-2 text-center font-bold text-black whitespace-normal" style={{ backgroundColor: '#FFF3E0', minWidth: '140px' }}>
              Temperature<br />Type<br />(Refrigerated<br />(0–10°C), Freezer<br />(-18°C and below)<br />Multi-<br />temperature)
            </th>
            {/* Decision-Maker Contact Details */}
            <th className="border border-gray-400 px-2 py-2 text-center font-bold text-black whitespace-normal" style={{ backgroundColor: '#D0E4F0', minWidth: '100px' }}>
              Name
            </th>
            <th className="border border-gray-400 px-2 py-2 text-center font-bold text-black whitespace-normal" style={{ backgroundColor: '#D0E4F0', minWidth: '100px' }}>
              Designation
            </th>
            <th className="border border-gray-400 px-2 py-2 text-center font-bold text-black whitespace-normal" style={{ backgroundColor: '#D0E4F0', minWidth: '100px' }}>
              Email
            </th>
            <th className="border border-gray-400 px-2 py-2 text-center font-bold text-black whitespace-normal" style={{ backgroundColor: '#D0E4F0', minWidth: '100px' }}>
              Phone /<br />Mobile
            </th>
            <th className="border border-gray-400 px-2 py-2 text-center font-bold text-black whitespace-normal" style={{ backgroundColor: '#D0E4F0', minWidth: '100px' }}>
              LinkedIn<br />Address
            </th>
            {/* Warehouse Profile Indicators */}
            <th className="border border-gray-400 px-2 py-2 text-center font-bold text-black whitespace-normal" style={{ backgroundColor: '#D4F0EA', minWidth: '120px' }}>
              Estimated<br />Facility Size<br />(Sq. Ft. Range)
            </th>
            <th className="border border-gray-400 px-2 py-2 text-center font-bold text-black whitespace-normal" style={{ backgroundColor: '#D4F0EA', minWidth: '130px' }}>
              High-Bay / Vertical<br />Storage Potential<br />(Yes/No/Moderate)
            </th>
            <th className="border border-gray-400 px-2 py-2 text-center font-bold text-black whitespace-normal" style={{ backgroundColor: '#D4F0EA', minWidth: '130px' }}>
              Throughput Intensity<br />Indicator (Low /<br />Medium / High)
            </th>
            <th className="border border-gray-400 px-2 py-2 text-center font-bold text-black whitespace-normal" style={{ backgroundColor: '#D4F0EA', minWidth: '130px' }}>
              SKU Complexity<br />(High SKU / Fast-<br />moving / Bulk Pallet)
            </th>
            {/* Automation Opportunity Mapping */}
            <th className="border border-gray-400 px-2 py-2 text-center font-bold text-black whitespace-normal" style={{ backgroundColor: '#D4F0EA', minWidth: '150px' }}>
              Automation<br />Alignment (AS/RS<br />Potential, Pallet<br />Shuttle Suitability,<br />Conveyor System<br />Relevance)
            </th>
            <th className="border border-gray-400 px-2 py-2 text-center font-bold text-black whitespace-normal" style={{ backgroundColor: '#D4F0EA', minWidth: '120px' }}>
              Retrofit vs New Build<br />Probability
            </th>
            <th className="border border-gray-400 px-2 py-2 text-center font-bold text-black whitespace-normal" style={{ backgroundColor: '#D4F0EA', minWidth: '150px' }}>
              Pain Point<br />Indicators<br />(Labor Pressure,<br />Space Constraint,<br />Energy Sensitivity,<br />Throughput<br />Bottleneck)
            </th>
            {/* Buying & Procurement Insights */}
            <th className="border border-gray-400 px-2 py-2 text-center font-bold text-black whitespace-normal" style={{ backgroundColor: '#E0D4EE', minWidth: '130px' }}>
              Typical Buying<br />Model:<br />(Direct OEM,<br />System Integrator<br />Led,<br />Consultant/EPC<br />Influenced)
            </th>
            <th className="border border-gray-400 px-2 py-2 text-center font-bold text-black whitespace-normal" style={{ backgroundColor: '#E0D4EE', minWidth: '130px' }}>
              Estimated Capex<br />Readiness<br />Indicator (Low /<br />Medium / High)
            </th>
            <th className="border border-gray-400 px-2 py-2 text-center font-bold text-black whitespace-normal" style={{ backgroundColor: '#E0D4EE', minWidth: '130px' }}>
              Technology<br />Adoption Profile<br />(Conservative /<br />Progressive / Early<br />Adopter)
            </th>
            <th className="border border-gray-400 px-2 py-2 text-center font-bold text-black whitespace-normal" style={{ backgroundColor: '#E0D4EE', minWidth: '130px' }}>
              Service<br />Sensitivity<br />(High –<br />mission-<br />critical freezer<br />ops)
            </th>
            {/* Expansion & Demand Signals */}
            <th className="border border-gray-400 px-2 py-2 text-center font-bold text-black whitespace-normal" style={{ backgroundColor: '#D5C8E6', minWidth: '130px' }}>
              Recent Facility<br />Expansion<br />Announcements
            </th>
            <th className="border border-gray-400 px-2 py-2 text-center font-bold text-black whitespace-normal" style={{ backgroundColor: '#D5C8E6', minWidth: '130px' }}>
              New Warehouse<br />Construction<br />Signals
            </th>
            <th className="border border-gray-400 px-2 py-2 text-center font-bold text-black whitespace-normal" style={{ backgroundColor: '#D5C8E6', minWidth: '130px' }}>
              Cold Storage<br />Capacity Additions
            </th>
            <th className="border border-gray-400 px-2 py-2 text-center font-bold text-black whitespace-normal" style={{ backgroundColor: '#D5C8E6', minWidth: '130px' }}>
              Entry into New<br />Geographies
            </th>
            {/* Strategic Scoring & Prioritization */}
            <th className="border border-gray-400 px-2 py-2 text-center font-bold text-black whitespace-normal" style={{ backgroundColor: '#C2E4D9', minWidth: '110px' }}>
              Automation<br />Opportunity Score<br />(1–5)
            </th>
            <th className="border border-gray-400 px-2 py-2 text-center font-bold text-black whitespace-normal" style={{ backgroundColor: '#C2E4D9', minWidth: '140px' }}>
              Territory Fit (Inside<br />Raymond West<br />Service Area /<br />Adjacent / Outside)
            </th>
            <th className="border border-gray-400 px-2 py-2 text-center font-bold text-black whitespace-normal" style={{ backgroundColor: '#C2E4D9', minWidth: '130px' }}>
              Conversion<br />Likelihood (12–24<br />Month Outlook)
            </th>
            <th className="border border-gray-400 px-2 py-2 text-center font-bold text-black whitespace-normal" style={{ backgroundColor: '#C2E4D9', minWidth: '160px' }}>
              Recommended<br />Outreach Angle:<br />(ROI on space<br />optimization, Labor<br />replacement,<br />Energy efficiency,<br />Throughput<br />acceleration,<br />Freezer-rated<br />reliability, etc.)
            </th>
          </tr>
        </thead>
        <tbody>
          {sampleRows.map((num, index) => (
            <tr key={num} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
              {/* Company & Facility Identification (8 cols) */}
              <td className="border border-gray-300 px-2 py-2 text-black text-center">Customer {num}</td>
              <td className="border border-gray-300 px-2 py-2 text-black text-center">xx</td>
              <td className="border border-gray-300 px-2 py-2 text-black text-center">xx</td>
              <td className="border border-gray-300 px-2 py-2 text-black text-center">xx</td>
              <td className="border border-gray-300 px-2 py-2 text-black text-center">xx</td>
              <td className="border border-gray-300 px-2 py-2 text-black text-center">xx</td>
              <td className="border border-gray-300 px-2 py-2 text-black text-center">xx</td>
              <td className="border border-gray-300 px-2 py-2 text-black text-center">xx</td>
              {/* Decision-Maker Contact Details (5 cols) */}
              <td className="border border-gray-300 px-2 py-2 text-black text-center">xx</td>
              <td className="border border-gray-300 px-2 py-2 text-black text-center">xx</td>
              <td className="border border-gray-300 px-2 py-2 text-black text-center">xx</td>
              <td className="border border-gray-300 px-2 py-2 text-black text-center">xx</td>
              <td className="border border-gray-300 px-2 py-2 text-black text-center">xx</td>
              {/* Automation Fit & Warehouse Profile (7 cols) */}
              <td className="border border-gray-300 px-2 py-2 text-black text-center">xx</td>
              <td className="border border-gray-300 px-2 py-2 text-black text-center">xx</td>
              <td className="border border-gray-300 px-2 py-2 text-black text-center">xx</td>
              <td className="border border-gray-300 px-2 py-2 text-black text-center">xx</td>
              <td className="border border-gray-300 px-2 py-2 text-black text-center">xx</td>
              <td className="border border-gray-300 px-2 py-2 text-black text-center">xx</td>
              <td className="border border-gray-300 px-2 py-2 text-black text-center">xx</td>
              {/* Buying & Procurement Insights (4 cols) */}
              <td className="border border-gray-300 px-2 py-2 text-black text-center">xx</td>
              <td className="border border-gray-300 px-2 py-2 text-black text-center">xx</td>
              <td className="border border-gray-300 px-2 py-2 text-black text-center">xx</td>
              <td className="border border-gray-300 px-2 py-2 text-black text-center">xx</td>
              {/* Expansion & Demand Signals (4 cols) */}
              <td className="border border-gray-300 px-2 py-2 text-black text-center">xx</td>
              <td className="border border-gray-300 px-2 py-2 text-black text-center">xx</td>
              <td className="border border-gray-300 px-2 py-2 text-black text-center">xx</td>
              <td className="border border-gray-300 px-2 py-2 text-black text-center">xx</td>
              {/* Strategic Scoring & Prioritization (4 cols) */}
              <td className="border border-gray-300 px-2 py-2 text-black text-center">xx</td>
              <td className="border border-gray-300 px-2 py-2 text-black text-center">xx</td>
              <td className="border border-gray-300 px-2 py-2 text-black text-center">xx</td>
              <td className="border border-gray-300 px-2 py-2 text-black text-center">xx</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )

  const tabs: { id: PropositionTab; label: string }[] = [
    { id: 1, label: 'Proposition 1' },
    { id: 2, label: 'Proposition 2' },
    { id: 3, label: 'Proposition 3' },
  ]

  return (
    <div className="w-full">
      <h2 className="text-xl font-bold text-black mb-6">Customer Intelligence Database</h2>

      {/* Proposition Tab Navigation */}
      <div className="flex border-b border-gray-300 mb-6">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-6 py-3 text-sm font-semibold border-b-2 transition-colors duration-200 ${
              activeTab === tab.id
                ? 'border-blue-600 text-blue-600 bg-blue-50'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Render Active Proposition Table */}
      <div className="bg-white rounded-lg border border-gray-200 p-4">
        {activeTab === 1 && renderProposition1Table()}
        {activeTab === 2 && renderProposition2Table()}
        {activeTab === 3 && renderProposition3Table()}
      </div>
    </div>
  )
}
