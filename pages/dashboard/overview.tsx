import { useClient } from '@hooks/use-client';

export default function OverviewPage() {
  useClient();

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Overview</h1>
      <p>Welcome to RetainerFlow Pro!</p>
    </div>
  );
}