import React, { useState, useEffect } from 'react';
import { BOMDashboardData } from '../types/dashboard';
import { dashboardApi, authApi } from '../services/api';

const SimpleDashboard: React.FC = () => {
  const [data, setData] = useState<BOMDashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);
  const [currentUser, setCurrentUser] = useState<any>(null);

  useEffect(() => {
    // Check authentication and user role
    const user = authApi.getCurrentUser();
    console.log('SimpleDashboard - user:', user);
    console.log('SimpleDashboard - user.role:', user?.role);

    if (!user || user.role !== 'bom') {
      setError(`Bạn không có quyền truy cập Dashboard BOM. Role: ${user?.role}`);
      setLoading(false);
      return;
    }

    setCurrentUser(user);
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    setLoading(true);
    setError(null);

    try {
      console.log('Loading dashboard data from API...');
      const dashboardData = await dashboardApi.getBOMDashboard();
      console.log('Dashboard data loaded:', dashboardData);
      setData(dashboardData);
      setLastUpdated(new Date());
      setError(null); // Clear any previous errors
    } catch (error: any) {
      console.error('Failed to load dashboard data:', error);
      setError(`Không thể tải dữ liệu từ API: ${error.message || 'Unknown error'}`);
      setData(null);
    } finally {
      setLoading(false);
    }
  };

  const handleRefresh = () => {
    loadDashboardData();
  };

  const handleLogout = async () => {
    try {
      await authApi.logout();
      window.location.reload();
    } catch (error) {
      console.error('Logout failed:', error);
      // Force logout even if API call fails
      localStorage.clear();
      sessionStorage.clear();
      window.location.reload();
    }
  };

  if (loading) {
    return (
      <div className="dashboard-container">
        <div className="header">
          <div className="header-title">
            <div className="header-icon">📊</div>
            <div className="header-text">
              <h1>BOM Dashboard</h1>
              <p>Tổng quan quản trị hệ thống</p>
            </div>
          </div>
        </div>
        <div className="main-content">
          <div className="loading">
            <div>⏳ Đang tải dữ liệu...</div>
          </div>
        </div>
      </div>
    );
  }

  if (error && !data) {
    return (
      <div className="dashboard-container">
        <div className="header">
          <div className="header-title">
            <div className="header-icon">📊</div>
            <div className="header-text">
              <h1>BOM Dashboard</h1>
              <p>Tổng quan quản trị hệ thống</p>
            </div>
          </div>
        </div>
        <div className="main-content">
          <div className="error">
            <div>❌ {error}</div>
            {currentUser && (
              <button
                onClick={handleLogout}
                style={{
                  marginTop: '1rem',
                  padding: '0.5rem 1rem',
                  background: '#ef4444',
                  color: 'white',
                  border: 'none',
                  borderRadius: '0.375rem',
                  cursor: 'pointer'
                }}
              >
                🚪 Đăng xuất
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="dashboard-container">
        <div className="header">
          <div className="header-title">
            <div className="header-icon">📊</div>
            <div className="header-text">
              <h1>BOM Dashboard</h1>
              <p>Tổng quan quản trị hệ thống</p>
            </div>
          </div>
        </div>
        <div className="main-content">
          <div className="error">
            <div>❌ Không có dữ liệu để hiển thị</div>
          </div>
        </div>
      </div>
    );
  }



  return (
    <div className="dashboard-container">
      {/* Header */}
      <div className="header">
        <div className="header-title">
          <div className="header-icon">📊</div>
          <div className="header-text">
            <h1>BOM Dashboard</h1>
            <p>Tổng quan quản trị hệ thống</p>
          </div>
        </div>
        <div className="header-actions">
          {currentUser && (
            <span style={{ fontSize: '0.875rem', color: '#6b7280', marginRight: '1rem' }}>
              👤 {currentUser.fullName || currentUser.email}
            </span>
          )}
          {lastUpdated && (
            <span style={{ fontSize: '0.875rem', color: '#6b7280' }}>
              📅 Cập nhật: {lastUpdated.toLocaleString('vi-VN')}
            </span>
          )}
          {error && (
            <span style={{ fontSize: '0.875rem', color: '#f59e0b', marginLeft: '0.5rem' }}>
              ⚠️ {error}
            </span>
          )}
          <button className="btn btn-secondary" onClick={() => alert('Chức năng xuất báo cáo sẽ được triển khai sau')}>
            📥 Xuất báo cáo
          </button>
          <button className="btn btn-primary" onClick={handleRefresh} disabled={loading}>
            {loading ? '⏳ Đang tải...' : '🔄 Làm mới'}
          </button>
          <button className="btn btn-secondary" onClick={handleLogout}>
            🚪 Đăng xuất
          </button>
        </div>
      </div>

      <div className="main-content">
        {/* Overview Cards */}
        <div className="grid grid-cols-4" style={{ marginBottom: '2rem' }}>
          <div className="card overview-card">
            <div className="overview-content">
              <div className="overview-label">Tổng số Project</div>
              <div className="overview-value text-blue">{data.overview.totalProjects}</div>
            </div>
            <div className="overview-icon bg-blue">📈</div>
          </div>

          <div className="card overview-card">
            <div className="overview-content">
              <div className="overview-label">Project Đang chạy</div>
              <div className="overview-value text-yellow">{data.overview.inProgressProjects}</div>
              <div style={{ fontSize: '0.875rem', color: '#6b7280' }}>
                ({data.overview.inProgressPercentage}%)
              </div>
            </div>
            <div className="overview-icon bg-yellow">⏰</div>
          </div>

          <div className="card overview-card">
            <div className="overview-content">
              <div className="overview-label">Hoàn thành đúng hạn</div>
              <div className="overview-value text-green">{data.overview.completedOnTimeProjects}</div>
              <div style={{ fontSize: '0.875rem', color: '#6b7280' }}>
                ({data.overview.completedPercentage}%)
              </div>
            </div>
            <div className="overview-icon bg-green">✅</div>
          </div>

          <div className="card overview-card">
            <div className="overview-content">
              <div className="overview-label">Project Trễ hạn</div>
              <div className="overview-value text-red">{data.overview.overdueProjects}</div>
              <div style={{ fontSize: '0.875rem', color: '#6b7280' }}>
                ({data.overview.overduePercentage}%)
              </div>
            </div>
            <div className="overview-icon bg-red">⚠️</div>
          </div>
        </div>


        {/* Risk Projects */}
        {data.riskProjects.length > 0 && (
          <div className="card" style={{ marginBottom: '2rem' }}>
            <h3 className="card-title">⚠️ Dự án rủi ro ({data.riskProjects.length})</h3>
            <div style={{ display: 'grid', gap: '1rem' }}>
              {data.riskProjects.map((project) => (
                <div 
                  key={project.projectId} 
                  style={{ 
                    padding: '1rem', 
                    border: `1px solid ${project.riskLevel === 'HIGH' ? '#fecaca' : project.riskLevel === 'MEDIUM' ? '#fde68a' : '#bfdbfe'}`,
                    borderRadius: '0.5rem',
                    backgroundColor: project.riskLevel === 'HIGH' ? '#fef2f2' : project.riskLevel === 'MEDIUM' ? '#fffbeb' : '#eff6ff'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                    <div>
                      <div style={{ fontWeight: '600', marginBottom: '0.25rem' }}>{project.projectName}</div>
                      <div style={{ fontSize: '0.875rem', color: '#6b7280' }}>
                        🏢 {project.spaceName} • 👤 {project.pmName}
                      </div>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <div style={{ 
                        fontSize: '1.125rem', 
                        fontWeight: 'bold',
                        color: project.riskLevel === 'HIGH' ? '#dc2626' : project.riskLevel === 'MEDIUM' ? '#d97706' : '#2563eb'
                      }}>
                        {project.overduePercentage}%
                      </div>
                      <div style={{ fontSize: '0.75rem', color: '#6b7280' }}>
                        {project.overdueTasksCount}/{project.totalTasks} tasks quá hạn
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Performance Tables */}
        <div className="grid grid-cols-2">
          {/* Space Performance */}
          <div className="card">
            <h3 className="card-title">🏢 Hiệu suất theo Space</h3>
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', fontSize: '0.875rem' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid #e5e7eb' }}>
                    <th style={{ textAlign: 'left', padding: '0.5rem', fontWeight: '600' }}>Space</th>
                    <th style={{ textAlign: 'center', padding: '0.5rem', fontWeight: '600' }}>Total Projects</th>
                    <th style={{ textAlign: 'center', padding: '0.5rem', fontWeight: '600' }}>Completed</th>
                    <th style={{ textAlign: 'center', padding: '0.5rem', fontWeight: '600' }}>Overdue</th>
                    <th style={{ textAlign: 'center', padding: '0.5rem', fontWeight: '600' }}>In-progress</th>
                    <th style={{ textAlign: 'center', padding: '0.5rem', fontWeight: '600' }}>% Completed On-time</th>
                  </tr>
                </thead>
                <tbody>
                  {data.spacePerformance.map((space) => (
                    <tr key={space.spaceId} style={{ borderBottom: '1px solid #f3f4f6' }}>
                      <td style={{ padding: '0.5rem' }}>
                        <span style={{ fontWeight: '500' }}>{space.spaceName}</span>
                      </td>
                      <td style={{ textAlign: 'center', padding: '0.5rem' }}>
                        <span style={{ fontWeight: '600' }}>{space.totalProjects}</span>
                      </td>
                      <td style={{ textAlign: 'center', padding: '0.5rem' }}>
                        <span style={{ color: '#10b981', fontWeight: '600' }}>{space.completedProjects || 0}</span>
                      </td>
                      <td style={{ textAlign: 'center', padding: '0.5rem' }}>
                        <span style={{ color: '#ef4444', fontWeight: '600' }}>{space.overdueProjects || 0}</span>
                      </td>
                      <td style={{ textAlign: 'center', padding: '0.5rem' }}>
                        <span style={{ color: '#f59e0b', fontWeight: '600' }}>{space.inProgressProjects || 0}</span>
                      </td>
                      <td style={{ textAlign: 'center', padding: '0.5rem' }}>
                        <span style={{
                          color: (space.completedOnTimePercentage || space.onTimeCompletionRate) >= 80 ? '#10b981' :
                                 (space.completedOnTimePercentage || space.onTimeCompletionRate) >= 60 ? '#f59e0b' : '#ef4444',
                          fontWeight: '600'
                        }}>
                          {space.completedOnTimePercentage || space.onTimeCompletionRate}%
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* PM Performance */}
          <div className="card">
            <h3 className="card-title">👤 Hiệu suất theo PM</h3>
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', fontSize: '0.875rem' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid #e5e7eb' }}>
                    <th style={{ textAlign: 'left', padding: '0.5rem', fontWeight: '600' }}>PM</th>
                    <th style={{ textAlign: 'center', padding: '0.5rem', fontWeight: '600' }}>Space</th>
                    <th style={{ textAlign: 'center', padding: '0.5rem', fontWeight: '600' }}>Total Projects</th>
                    <th style={{ textAlign: 'center', padding: '0.5rem', fontWeight: '600' }}>Completed</th>
                    <th style={{ textAlign: 'center', padding: '0.5rem', fontWeight: '600' }}>Overdue</th>
                    <th style={{ textAlign: 'center', padding: '0.5rem', fontWeight: '600' }}>In-progress</th>
                    <th style={{ textAlign: 'center', padding: '0.5rem', fontWeight: '600' }}>% Completed On-time</th>
                  </tr>
                </thead>
                <tbody>
                  {data.pmPerformance
                    .sort((a, b) => (b.completedOnTimePercentage || b.onTimeCompletionRate) - (a.completedOnTimePercentage || a.onTimeCompletionRate))
                    .map((pm, index) => (
                    <tr key={pm.pmId} style={{ borderBottom: '1px solid #f3f4f6' }}>
                      <td style={{ padding: '0.5rem' }}>
                        <span style={{ fontWeight: '500' }}>
                          {index === 0 && '👑 '}{pm.pmName}
                        </span>
                      </td>
                      <td style={{ textAlign: 'center', padding: '0.5rem' }}>
                        <span style={{ fontSize: '0.75rem', color: '#6b7280' }}>{pm.spaceName || 'N/A'}</span>
                      </td>
                      <td style={{ textAlign: 'center', padding: '0.5rem' }}>
                        <span style={{ fontWeight: '600' }}>{pm.totalProjects}</span>
                      </td>
                      <td style={{ textAlign: 'center', padding: '0.5rem' }}>
                        <span style={{ color: '#10b981', fontWeight: '600' }}>{pm.completedProjects || 0}</span>
                      </td>
                      <td style={{ textAlign: 'center', padding: '0.5rem' }}>
                        <span style={{ color: '#ef4444', fontWeight: '600' }}>{pm.overdueProjects || pm.overdueProjectsCount || 0}</span>
                      </td>
                      <td style={{ textAlign: 'center', padding: '0.5rem' }}>
                        <span style={{ color: '#f59e0b', fontWeight: '600' }}>{pm.inProgressProjects || pm.activeProjectsCount || 0}</span>
                      </td>
                      <td style={{ textAlign: 'center', padding: '0.5rem' }}>
                        <span style={{
                          color: (pm.completedOnTimePercentage || pm.onTimeCompletionRate) >= 80 ? '#10b981' :
                                 (pm.completedOnTimePercentage || pm.onTimeCompletionRate) >= 60 ? '#f59e0b' : '#ef4444',
                          fontWeight: '600'
                        }}>
                          {pm.completedOnTimePercentage || pm.onTimeCompletionRate}%
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
        {/* System Progress */}
        <div className="grid grid-cols-2" style={{ marginTop: '2rem' }}>
          <div className="card">
            <h3 className="card-title">Tiến độ hệ thống</h3>
            <div style={{ marginBottom: '1rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                <span>Tỷ lệ hoàn thành</span>
                <span className="text-green" style={{ fontWeight: 'bold' }}>{data.systemProgress.completionPercentage}%</span>
              </div>
              <div style={{ width: '100%', height: '0.75rem', backgroundColor: '#e5e7eb', borderRadius: '0.375rem' }}>
                <div
                  style={{
                    width: `${data.systemProgress.completionPercentage}%`,
                    height: '100%',
                    backgroundColor: '#22c55e',
                    borderRadius: '0.375rem',
                    transition: 'width 0.3s'
                  }}
                />
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1rem', textAlign: 'center' }}>
              <div>
                <div style={{ fontSize: '1.125rem', fontWeight: '600', color: '#6b7280' }}>{data.systemProgress.pendingTasks}</div>
                <div style={{ fontSize: '0.75rem', color: '#9ca3af' }}>Pending</div>
              </div>
              <div>
                <div style={{ fontSize: '1.125rem', fontWeight: '600', color: '#3b82f6' }}>{data.systemProgress.processingTasks}</div>
                <div style={{ fontSize: '0.75rem', color: '#9ca3af' }}>Processing</div>
              </div>
              <div>
                <div style={{ fontSize: '1.125rem', fontWeight: '600', color: '#22c55e' }}>{data.systemProgress.completedTasks}</div>
                <div style={{ fontSize: '0.75rem', color: '#9ca3af' }}>Completed</div>
              </div>
              <div>
                <div style={{ fontSize: '1.125rem', fontWeight: '600', color: '#ef4444' }}>{data.systemProgress.overdueTasks}</div>
                <div style={{ fontSize: '0.75rem', color: '#9ca3af' }}>Overdue</div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default SimpleDashboard;
