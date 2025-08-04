import React, { useState } from 'react';

type Asset = {
  id: number;
  name: string;
  extid: string;
  status: string;
  category: string;
  locationId: string;
  assignedTo: string;
  lastCheckedAt: string;
  nextMaintenanceAt: string;
};

interface Props {
  assets: Asset[];
  onDelete: (id: number) => void;
  onSelect: (asset: Asset) => void;
}

export default function AssetList({ assets, onDelete, onSelect }: Props) {
  const [search, setSearch] = useState('');

  const filtered = assets.filter(a =>
    a.name.toLowerCase().includes(search.toLowerCase()) ||
    a.extid.toLowerCase().includes(search.toLowerCase()) ||
    a.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <h2>Asset List</h2>
      <input placeholder="Search..." value={search} onChange={(e) => setSearch(e.target.value)} />
      <table>
        <thead>
          <tr>
            <th>Name</th><th>Status</th><th>Ext ID</th><th>Category</th><th>Assigned</th><th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filtered.map((asset) => (
            <tr key={asset.id}>
              <td><a href="#" onClick={() => onSelect(asset)}>{asset.name}</a></td>
              <td>{asset.status}</td>
              <td>{asset.extid}</td>
              <td>{asset.category}</td>
              <td>{asset.assignedTo}</td>
              <td><button onClick={() => onDelete(asset.id)}>Delete</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
