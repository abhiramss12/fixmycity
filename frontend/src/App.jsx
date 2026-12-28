import { useEffect, useState } from 'react';
import axios from 'axios';
import { ThumbsUp, MapPin, PlusCircle, LayoutDashboard, List } from 'lucide-react';
import MapPicker from './components/MapPicker';
import AdminDashboard from './components/AdminDashboard';

const API = 'http://localhost:5000/api';

export default function App() {
  const [view, setView] = useState('feed'); // 'feed' | 'report' | 'admin'
  const [issues, setIssues] = useState([]);
  const [form, setForm] = useState({ title: '', description: '', category: 'Pothole', neighborhood: '' });
  const [position, setPosition] = useState({ lat: 12.9716, lng: 77.5946 });
  const [image, setImage] = useState(null);

  const fetchIssues = async () => {
    const res = await axios.get(`${API}/issues`);
    setIssues(res.data);
  };

  useEffect(() => {
  axios.get(`${API}/issues`).then((res) => setIssues(res.data));
}, []);

  const handleUpvote = async (id) => {
    await axios.post(`${API}/issues/${id}/upvote`);
    fetchIssues();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = new FormData();
    Object.keys(form).forEach((k) => data.append(k, form[k]));
    data.append('lat', position.lat);
    data.append('lng', position.lng);
    if (image) data.append('image', image);

    await axios.post(`${API}/issues`, data);
    setForm({ title: '', description: '', category: 'Pothole', neighborhood: '' });
    setImage(null);
    fetchIssues();
    setView('feed');
  };

  const statusBadge = (status) => {
    const colors = {
      Reported: 'bg-red-100 text-red-700',
      'In Progress': 'bg-yellow-100 text-yellow-700',
      Resolved: 'bg-green-100 text-green-700',
    };
    return <span className={`px-2 py-1 rounded-full text-xs font-semibold ${colors[status]}`}>{status}</span>;
  };

  return (
    <div className="min-h-screen bg-gray-100 text-gray-900">
      <nav className="bg-blue-700 text-white p-4 shadow">
        <div className="max-w-5xl mx-auto flex justify-between items-center">
          <h1 className="text-xl font-bold">FixMyCity</h1>
          <div className="flex gap-3">
            <button onClick={() => setView('feed')} className="flex items-center gap-1 hover:underline"><List size={18}/> Feed</button>
            <button onClick={() => setView('report')} className="flex items-center gap-1 bg-white text-blue-700 px-3 py-1 rounded font-semibold"><PlusCircle size={18}/> Report</button>
            <button onClick={() => setView('admin')} className="flex items-center gap-1 hover:underline"><LayoutDashboard size={18}/> Admin</button>
          </div>
        </div>
      </nav>

      <main className="max-w-5xl mx-auto p-6">
        {view === 'feed' && (
          <div className="grid md:grid-cols-2 gap-6">
            {issues.map((issue) => (
              <div key={issue.id} className="bg-white rounded-xl shadow overflow-hidden">
                <div className="grid grid-cols-2 gap-1 bg-gray-200">
                  {issue.before_image && (
                    <img src={issue.before_image} alt="Before" className={`h-48 w-full object-cover ${!issue.after_image ? 'col-span-2' : ''}`} />
                  )}
                  {issue.after_image && (
                    <img src={issue.after_image} alt="After" className="h-48 w-full object-cover" />
                  )}
                </div>
                <div className="p-4 space-y-2">
                  <div className="flex justify-between items-center">
                    {statusBadge(issue.status)}
                    <span className="text-xs text-gray-500">{issue.category}</span>
                  </div>
                  <h2 className="font-bold text-lg">{issue.title}</h2>
                  <p className="text-sm text-gray-600">{issue.description}</p>
                  <div className="flex justify-between items-center pt-2">
                    <span className="text-xs text-gray-500 flex items-center gap-1"><MapPin size={14}/> {issue.neighborhood}</span>
                    <button onClick={() => handleUpvote(issue.id)} className="flex items-center gap-1 bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-sm font-semibold hover:bg-blue-100">
                      <ThumbsUp size={14}/> {issue.upvotes}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {view === 'report' && (
          <form onSubmit={handleSubmit} className="bg-white p-6 rounded-xl shadow max-w-2xl mx-auto space-y-4">
            <h2 className="text-2xl font-bold">Report a Civic Issue</h2>
            <input required placeholder="Issue Title (e.g. Deep pothole near metro)" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="w-full border p-2 rounded" />
            <textarea placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="w-full border p-2 rounded" />
            <div className="grid grid-cols-2 gap-4">
              <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="border p-2 rounded">
                <option>Pothole</option><option>Streetlight</option><option>Water Leak</option><option>Garbage</option>
              </select>
              <input required placeholder="Neighborhood (e.g. Indiranagar)" value={form.neighborhood} onChange={(e) => setForm({ ...form, neighborhood: e.target.value })} className="border p-2 rounded" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Upload Photo</label>
              <input type="file" accept="image/*" onChange={(e) => setImage(e.target.files[0])} />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Click Map to Drop GPS Pin</label>
              <MapPicker position={position} setPosition={setPosition} />
            </div>
            <button type="submit" className="w-full bg-blue-700 text-white py-2 rounded font-bold hover:bg-blue-800">Submit Issue</button>
          </form>
        )}

        {view === 'admin' && <AdminDashboard issues={issues} refreshIssues={fetchIssues} />}
      </main>
    </div>
  );
}