import React, { useState } from 'react';

type Asset = {
  id?: number;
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

interface Props {
  onSave: (asset: Asset) => void;
}

export default function AssetForm({ onSave }: Props) {
  const [formData, setFormData] = useState<Asset>({
    name: '', extid: '', status: '', category: '', locationId: '',
    assignedTo: '', lastCheckedAt: '', nextMaintenanceAt: '',
    manufacturer: '', modelNumber: '', serialNumber: '',
    purchaseDate: '', warrantyTill: '', notes: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = () => {
    onSave({ ...formData, id: Date.now() });
    setFormData(prev => Object.fromEntries(Object.keys(prev).map(k => [k, ''])) as Asset);
  };

  return (
    <div>
      <h2>Create Asset</h2>
      {Object.keys(formData).map((key) => (
        <div key={key}>
          <label>{key}</label>
          <input type="text" name={key} value={(formData as any)[key]} onChange={handleChange} />
        </div>
      ))}
      <button onClick={handleSubmit}>Save</button>
    </div>
  );
  

}
