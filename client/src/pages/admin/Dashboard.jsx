import { useState, useEffect } from 'react';
import api from '../../api/adminApi';
import { Users, UserPlus, BookOpen, Bell } from 'lucide-react';
import { toast } from 'react-hot-toast';

const StatCard = ({ title, count, icon, color }) => (
  <div className="bg-white rounded-xl shadow-sm p-6 flex items-center space-x-4 border-l-4 border-transparent hover:border-indigo-500 transition-all cursor-pointer">
    <div className={`p-4 rounded-full ${color} bg-opacity-10 text-xl`}>
      {icon}
    </div>
    <div>
      <h3 className="text-gray-500 text-sm font-medium">{title}</h3>
      <p className="text-2xl font-bold text-gray-800">{count}</p>
    </div>
  </div>
);

const Dashboard = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const res = await api.get('/dashboard/summary');
        setData(res.data);
      } catch (err) {
        toast.error('Failed to load dashboard data');
      } finally {
        setLoading(false);
      }
    };
    fetchDashboard();
  }, []);

  if (loading) return <div className="text-center mt-20 text-indigo-600 font-bold text-xl animate-pulse">Loading Dashboard...</div>;
  if (!data) return <div className="text-center mt-20 text-red-500">No data available</div>;

  return (
    <div className="space-y-6 animate-in fade-in zoom-in duration-500">
      <h1 className="text-3xl font-bold text-gray-800">Dashboard</h1>
      
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Total Students" count={data.stats.totalStudents} icon={<Users size={28} className="text-blue-600"/>} color="bg-blue-600" />
        <StatCard title="Total Teachers" count={data.stats.totalTeachers} icon={<UserPlus size={28} className="text-green-600"/>} color="bg-green-600" />
        <StatCard title="Total Classes" count={data.stats.totalClasses} icon={<BookOpen size={28} className="text-purple-600"/>} color="bg-purple-600" />
        <StatCard title="Active Notices" count={data.stats.totalNotices} icon={<Bell size={28} className="text-yellow-600"/>} color="bg-yellow-600" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
        {/* Recent Students */}
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          <div className="border-b border-gray-100 px-6 py-4">
            <h2 className="text-lg font-semibold text-gray-800">Recently Added Students</h2>
          </div>
          <div className="divide-y divide-gray-100">
            {data.recentStudents.map(student => (
              <div key={student._id} className="px-6 py-4 flex justify-between items-center hover:bg-gray-50 transition">
                <div>
                  <p className="text-sm font-medium text-gray-900">{student.name}</p>
                  <p className="text-xs text-gray-500">Roll No: {student.rollNumber}</p>
                </div>
                <span className="px-3 py-1 bg-indigo-100 text-indigo-800 rounded-full text-xs font-medium">New</span>
              </div>
            ))}
            {data.recentStudents.length === 0 && (
              <div className="px-6 py-8 text-center text-gray-500">No recent students found</div>
            )}
          </div>
        </div>

        {/* Recent Notices */}
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          <div className="border-b border-gray-100 px-6 py-4">
            <h2 className="text-lg font-semibold text-gray-800">Recent Notices</h2>
          </div>
          <div className="divide-y divide-gray-100">
            {data.recentNotices.map(notice => (
              <div key={notice._id} className="px-6 py-4 hover:bg-gray-50 transition">
                <p className="text-sm font-medium text-gray-900 truncate">{notice.title}</p>
                <p className="text-xs text-gray-500 mt-1">{new Date(notice.date).toLocaleDateString()}</p>
              </div>
            ))}
            {data.recentNotices.length === 0 && (
              <div className="px-6 py-8 text-center text-gray-500">No recent notices found</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
