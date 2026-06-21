import { useClient } from '@root/lib/utils';
import { AppLayout } from '@root/app/layout';
import { useEffect, useState } from 'react';
import { deliverables } from '@/lib/data';

export default function DeliverableTrackingPage() {
  useClient();
  const [deliverablesList, setDeliverablesList] = useState(deliverables);

  useEffect(() => {
    setDeliverablesList(deliverables);
  }, [deliverables]);

  return (
    <AppLayout>
      <h1 className="font-bold text-zinc-900 tracking-tight text-3xl">Deliverable Tracking</h1>
      <table className="w-full mt-6">
        <thead className="bg-zinc-50">
          <tr>
            <th className="px-6 py-3 text-zinc-900 font-bold">Client Name</th>
            <th className="px-6 py-3 text-zinc-900 font-bold">Deliverable Name</th>
            <th className="px-6 py-3 text-zinc-900 font-bold">Status</th>
          </tr>
        </thead>
        <tbody>
          {deliverablesList.map((deliverable) => (
            <tr key={deliverable.id} className="bg-white border-b border-zinc-200">
              <td className="px-6 py-3 text-zinc-600">{clients.find((client) => client.id === deliverable.clientId).name}</td>
              <td className="px-6 py-3 text-zinc-600">{deliverable.name}</td>
              <td className="px-6 py-3 text-zinc-600">{deliverable.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </AppLayout>
  );
}