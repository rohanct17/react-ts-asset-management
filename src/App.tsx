import React, { useState } from 'react';
import AssetForm from './components/asset-form';
import AssetList from './components/asset-list';
import AssetDetails from './components/asset-details';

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
  manufacturer: string;
  modelNumber: string;
  serialNumber: string;
  purchaseDate: string;
  warrantyTill: string;
  notes: string;
};

export default function App() {
  const [tab, setTab] = useState('form');
  const [assets, setAssets] = useState<Asset[]>([]);
  const [selected, setSelected] = useState<Asset | null>(null);

  const addAsset = (asset: Asset) => setAssets(prev => [...prev, asset]);
  const deleteAsset = (id: number) => setAssets(prev => prev.filter(a => a.id !== id));

  return (
    <div style={{ padding: 20 }}>
      <h1>Asset Management</h1>
      <div>
        <button onClick={() => setTab('form')}>Create Asset</button>
        <button onClick={() => setTab('list')}>View Assets</button>
        <button onClick={() => setTab('details')}>Asset Details</button>
      </div>
      <hr />
      {tab === 'form' && <AssetForm onSave={addAsset} />}
      {tab === 'list' && (
        <AssetList
          assets={assets}
          onDelete={deleteAsset}
          onSelect={(asset) => {
            setSelected(asset);
            setTab('details');
          }}
        />
      )}
      {tab === 'details' && <AssetDetails asset={selected} />}
    </div>
  );
}
