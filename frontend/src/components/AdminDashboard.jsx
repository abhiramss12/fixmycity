import { useEffect, useState } from 'react';
import axios from 'axios';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const API = 'http://localhost:5000/api';
const COLORS = ['#ef4444', '#f59e0b', '#10b981'];

export default function AdminDashboard({ issues, refreshIssues }) {
  const [analytics, setAnalytics] = useState({ hotspots: [], statuses: [] });
  const [afterFiles, setAfterFiles] = useState({});

  useEffect(() => {
    axios.get(`${API}/analytics`).then((res) => setAnalytics(res.data));
  }, [issues]);

  const updateStatus = async (id, status) => {
    const formData = new FormData();
    formData.append('status', status);
    if (afterFiles[id]) formData.append('afterImage', afterFiles[id]);

    await axios.patch(`${API}/issues/${id}/status`, formData);
    refreshIssues();
  };

  return (
    <div className="space-y-8">
      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-white p-5 rounded-xl shadow">
          <h3 className="font-bold text-lg mb-4">Issue Hotspots by Neighborhood</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={analytics.hotspots}>
              <XAxis dataKey="neighborhood" />
              <YAxis allowDecimals={false} />
              <Tooltip />
              <Bar dataKey="count" fill="#2563eb" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white p-5 rounded-xl shadow">
          <h3 className="font-bold text-lg mb-4">Issues by Status</h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie data={analytics.statuses} dataKey="count" nameKey="status" cx="50%" cy="50%" outerRadius={80} label>
                {analytics.statuses.map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-white p-5 rounded-xl shadow overflow-x-auto">
        <h3 className="font-bold text-lg mb-4">Manage Issues & Upload After Photos</h3>
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b text-sm text-gray-500">
              <th className="py-2">Title</th>
              <th>Neighborhood</th>
              <th>Upvotes</th>
              <th>Status</th>
              <th>After Photo & Action</th>
            </tr>
          </thead>
          <tbody>
            {issues.map((issue) => (
              <tr key={issue.id} className="border-b text-sm">
                <td className="py-3 font-medium">{issue.title}</td>
                <td>{issue.neighborhood}</td>
                <td>{issue.upvotes}</td>
                <td>
                  <select
                    value={issue.status}
                    onChange={(e) => updateStatus(issue.id, e.target.value)}
                    className="border rounded px-2 py-1"
                  >
                    <option value="Reported">Reported</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Resolved">Resolved</option>
                  </select>
                </td>
                <td className="flex items-center gap-2 py-3">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => setAfterFiles({ ...afterFiles, [issue.id]: e.target.files[0] })}
                    className="text-xs"
                  />
                  <button
                    onClick={() => updateStatus(issue.id, 'Resolved')}
                    className="bg-green-600 text-white px-3 py-1 rounded text-xs"
                  >
                    Resolve
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}