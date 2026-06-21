import { useClient } from '@root/lib/utils';
import { AppLayout } from '@root/app/layout';
import { useEffect, useState } from 'react';
import { clients } from '@/lib/data';

export default function ClientManagementPage() {
  useClient();
  const [clientsList, setClientsList] = useState(clients);

  useEffect(() => {
    setClientsList(clients);
  }, [clients]);

  return (
    <AppLayout>
      <h1 className="font-bold text-zinc-900 tracking-tight text-3xl">Client Management</h1>
      <table className="w-full mt-6">
        <thead className="bg-zinc-50">
          <tr>
            <th className="px-6 py-3 text-zinc-900 font-bold">Client Name</th>
            <th className="px-6 py-3 text-zinc-900 font-bold">Retainers</th>
          </tr>
        </thead>
        <tbody>
          {clientsList.map((client) => (
            <tr key={client.id} className="bg-white border-b border-zinc-200">
              <td className="px-6 py-3 text-zinc-600">{client.name}</td>
              <td className="px-6 py-3 text-zinc-600">{client.retainers.length}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </AppLayout>
  );
}