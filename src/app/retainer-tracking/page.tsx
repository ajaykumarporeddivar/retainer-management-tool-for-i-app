import { useClient } from '@root/lib/utils';
import { AppLayout } from '@root/app/layout';
import { useEffect, useState } from 'react';
import { clients } from '@/lib/data';

export default function RetainerTrackingPage() {
  useClient();
  const [retainersList, setRetainersList] = useState([]);

  useEffect(() => {
    setRetainersList(clients.reduce((acc, client) => acc.concat(client.retainers), []));
  }, [clients]);

  return (
    <AppLayout>
      <h1 className="font-bold text-zinc-900 tracking-tight text-3xl">Retainer Tracking</h1>
      <table className="w-full mt-6">
        <thead className="bg-zinc-50">
          <tr>
            <th className="px-6 py-3 text-zinc-900 font-bold">Client Name</th>
            <th className="px-6 py-3 text-zinc-900 font-bold">Retainer Amount</th>
            <th className="px-6 py-3 text-zinc-900 font-bold">Due Date</th>
          </tr>
        </thead>
        <tbody>
          {retainersList.map((retainer) => (
            <tr key={retainer.id} className="bg-white border-b border-zinc-200">
              <td className="px-6 py-3 text-zinc-600">{clients.find((client) => client.retainers.includes(retainer)).name}</td>
              <td className="px-6 py-3 text-zinc-600">{retainer.amount}</td>
              <td className="px-6 py-3 text-zinc-600">{retainer.dueDate}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </AppLayout>
  );
}