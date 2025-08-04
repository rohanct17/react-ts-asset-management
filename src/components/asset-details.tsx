import React, { useState } from 'react';

type Asset = {
  [key: string]: string | number | undefined;
};

interface Props {
  asset: Asset | null;
}

export default function AssetDetails({ asset }: Props) {
  const [ticket, setTicket] = useState('');

  const submitTicket = () => {
    alert(`Ticket for ${asset?.name}: ${ticket}`);
    setTicket('');
  };

  const history = [
    { timestamp: '2025-01-01', action: 'Created', user: 'Admin', details: 'Initial creation' },
    { timestamp: '2025-06-10', action: 'Updated', user: 'Tech1', details: 'Maintenance' }
  ];

  if (!asset) return <p>Select an asset to view details.</p>;

  return (
    <div>
      <h2>Asset Details</h2>
      <ul>
        {Object.entries(asset).map(([k, v]) => (
          <li key={k}><strong>{k}</strong>: {v}</li>
        ))}
      </ul>

      <h3>History</h3>
      <table>
        <thead><tr><th>Date</th><th>Action</th><th>User</th><th>Details</th></tr></thead>
        <tbody>
          {history.map((h, i) => (
            <tr key={i}>
              <td>{h.timestamp}</td>
              <td>{h.action}</td>
              <td>{h.user}</td>
              <td>{h.details}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <h3>Raise Ticket</h3>
      <textarea value={ticket} onChange={(e) => setTicket(e.target.value)} />
      <button onClick={submitTicket}>Submit Ticket</button>
    </div>
  );
}
