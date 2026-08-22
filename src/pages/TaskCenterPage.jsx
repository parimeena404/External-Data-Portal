import React, { useState } from 'react';
import { DEMO_TASKS, TASK_STATUSES, PRIORITY_LEVELS, COMPLAINT_CATEGORIES } from '../data/demoData';
import {
  Search, Filter, CheckCircle2, Clock, AlertTriangle, ArrowRight,
  Sparkles, Upload, MapPin, Camera, UserCheck, ShieldAlert,
  Send, X, Check, Eye, ChevronDown, RefreshCw
} from 'lucide-react';

export default function TaskCenterPage() {
  const [tasks, setTasks] = useState(DEMO_TASKS);
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterPriority, setFilterPriority] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTask, setSelectedTask] = useState(null);
  const [showProofModal, setShowProofModal] = useState(false);
  const [proofNote, setProofNote] = useState('');
  const [proofSubmitted, setProofSubmitted] = useState(false);

  const filteredTasks = tasks.filter(task => {
    const matchesStatus = filterStatus === 'all' || task.status === filterStatus;
    const matchesPriority = filterPriority === 'all' || task.priority === filterPriority;
    const matchesSearch = task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          task.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          task.id.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesStatus && matchesPriority && matchesSearch;
  });

  const handleUpdateStatus = (taskId, newStatus) => {
    setTasks(prev => prev.map(t => t.id === taskId ? { ...t, status: newStatus } : t));
    if (selectedTask && selectedTask.id === taskId) {
      setSelectedTask(prev => ({ ...prev, status: newStatus }));
    }
  };

  const handleSubmitProof = (e) => {
    e.preventDefault();
    if (selectedTask) {
      handleUpdateStatus(selectedTask.id, 'awaiting_verification');
      setProofSubmitted(true);
      setTimeout(() => {
        setProofSubmitted(false);
        setShowProofModal(false);
      }, 1500);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      {/* Page Header */}
      <div className="page-header">
        <div className="page-header-content">
          <h1 className="page-title">Universal Task Center</h1>
          <p className="page-subtitle">
            Central orchestration layer for environmental tasks, citizen requests, and cleanup dispatches.
          </p>
        </div>
        <div className="page-header-actions">
          <button className="btn btn-sm btn-outline flex items-center gap-1" onClick={() => setTasks(DEMO_TASKS)}>
            <RefreshCw size={14} />
            <span>Sync with Citizen Stream</span>
          </button>
        </div>
      </div>

      {/* AI Smart Assignment Highlight Banner */}
      <div className="card" style={{
        background: 'linear-gradient(135deg, #0a1929 0%, #1a365d 100%)',
        color: 'white',
        padding: '20px 24px',
        border: '1px solid rgba(255,255,255,0.1)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <div style={{
              width: '42px', height: '42px', borderRadius: '10px',
              background: 'rgba(26, 154, 90, 0.2)', color: 'var(--green-300)',
              display: 'flex', alignItems: 'center', justifyContent: 'center'
            }}>
              <Sparkles size={22} />
            </div>
            <div>
              <div style={{ fontSize: '0.95rem', fontWeight: 700, color: 'white' }}>
                AI Smart Routing Engine Active
              </div>
              <div style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.7)' }}>
                Evaluating location, complaint severity, entity capability matrix, and average team response speed (42 min).
              </div>
            </div>
          </div>
          <span className="badge badge-success">98.4% Dispatch Accuracy</span>
        </div>
      </div>

      {/* Filters & Search Bar */}
      <div className="card" style={{ padding: '16px' }}>
        <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between' }}>
          <div className="search-input-wrapper" style={{ width: '300px' }}>
            <Search size={16} className="search-icon" />
            <input
              type="text"
              className="search-input"
              placeholder="Search by ID, title, or ward..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <span style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--navy-700)' }}>Status:</span>
              <select
                className="form-select"
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                style={{ padding: '6px 12px', fontSize: '0.8rem' }}
              >
                <option value="all">All Statuses ({tasks.length})</option>
                {TASK_STATUSES.map(s => (
                  <option key={s.id} value={s.id}>{s.label}</option>
                ))}
              </select>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <span style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--navy-700)' }}>Priority:</span>
              <select
                className="form-select"
                value={filterPriority}
                onChange={(e) => setFilterPriority(e.target.value)}
                style={{ padding: '6px 12px', fontSize: '0.8rem' }}
              >
                <option value="all">All Priorities</option>
                {PRIORITY_LEVELS.map(p => (
                  <option key={p.id} value={p.id}>{p.label}</option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Task Grid / Table */}
      <div className="card">
        <div style={{ overflowX: 'auto' }}>
          <table className="data-table">
            <thead>
              <tr>
                <th>Task ID</th>
                <th>Title & Category</th>
                <th>Priority</th>
                <th>Reported By / Time</th>
                <th>Assigned Entity</th>
                <th>Status</th>
                <th style={{ textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredTasks.length === 0 ? (
                <tr>
                  <td colSpan="7" style={{ textAlign: 'center', padding: '40px', color: 'var(--text-secondary)' }}>
                    No tasks match the active filters.
                  </td>
                </tr>
              ) : (
                filteredTasks.map(task => (
                  <tr key={task.id} style={{ cursor: 'pointer' }} onClick={() => setSelectedTask(task)}>
                    <td>
                      <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, color: 'var(--navy-800)' }}>
                        {task.id}
                      </span>
                    </td>
                    <td>
                      <div style={{ fontWeight: 600, color: 'var(--navy-900)' }}>{task.title}</div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <MapPin size={12} />
                        <span>{task.location}</span>
                        <span>•</span>
                        <span className="badge badge-neutral" style={{ fontSize: '0.65rem' }}>{task.category}</span>
                      </div>
                    </td>
                    <td>
                      <span className={`badge badge-${task.priority === 'critical' ? 'danger' : task.priority === 'high' ? 'warning' : 'info'}`}>
                        {task.priority.toUpperCase()}
                      </span>
                    </td>
                    <td>
                      <div style={{ fontSize: '0.8rem', fontWeight: 500 }}>{task.reportedBy}</div>
                      <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                        {new Date(task.reportedDate).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} • {new Date(task.reportedDate).toLocaleDateString()}
                      </div>
                    </td>
                    <td>
                      <div style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--navy-700)' }}>{task.assignedOrg}</div>
                      <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>{task.assignedTeam}</div>
                    </td>
                    <td>
                      <span className={`badge badge-${task.status === 'completed' ? 'success' : task.status === 'in_progress' ? 'warning' : task.status === 'awaiting_verification' ? 'info' : 'navy'}`}>
                        {task.status.replace('_', ' ').toUpperCase()}
                      </span>
                    </td>
                    <td style={{ textAlign: 'right' }} onClick={(e) => e.stopPropagation()}>
                      <div style={{ display: 'flex', gap: '6px', justifyContent: 'flex-end' }}>
                        <button
                          onClick={() => setSelectedTask(task)}
                          className="btn btn-sm btn-outline"
                          title="View Details"
                        >
                          <Eye size={14} />
                        </button>
                        {task.status === 'in_progress' && (
                          <button
                            onClick={() => {
                              setSelectedTask(task);
                              setShowProofModal(true);
                            }}
                            className="btn btn-sm btn-accent"
                          >
                            Submit Proof
                          </button>
                        )}
                        {task.status === 'new' && (
                          <button
                            onClick={() => handleUpdateStatus(task.id, 'accepted')}
                            className="btn btn-sm btn-primary"
                          >
                            Accept
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Task Details Modal */}
      {selectedTask && (
        <div className="modal-overlay" onClick={() => setSelectedTask(null)}>
          <div className="modal" style={{ maxWidth: '680px' }} onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 700 }}>{selectedTask.id}</span>
                  <span className={`badge badge-${selectedTask.priority === 'critical' ? 'danger' : 'warning'}`}>
                    {selectedTask.priority.toUpperCase()}
                  </span>
                  <span className="badge badge-success">
                    {selectedTask.status.replace('_', ' ').toUpperCase()}
                  </span>
                </div>
                <h3 style={{ fontSize: '1.2rem', fontWeight: 800, marginTop: '4px' }}>{selectedTask.title}</h3>
              </div>
              <button onClick={() => setSelectedTask(null)} className="btn-icon btn-ghost">
                <X size={20} />
              </button>
            </div>

            <div className="modal-body" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div style={{ background: 'var(--grey-50)', padding: '16px', borderRadius: '8px', border: '1px solid var(--border-light)' }}>
                <div style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '4px' }}>
                  TASK DESCRIPTION & CITIZEN REMARKS
                </div>
                <p style={{ fontSize: '0.9rem', color: 'var(--navy-900)', lineHeight: 1.5 }}>
                  {selectedTask.description}
                </p>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Location / GPS</div>
                  <div style={{ fontWeight: 600, fontSize: '0.85rem' }}>{selectedTask.location}</div>
                  <div style={{ fontSize: '0.75rem', fontFamily: 'var(--font-mono)', color: 'var(--text-secondary)' }}>
                    Lat: {selectedTask.coordinates?.lat}, Lng: {selectedTask.coordinates?.lng}
                  </div>
                </div>

                <div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Reported By</div>
                  <div style={{ fontWeight: 600, fontSize: '0.85rem' }}>{selectedTask.reportedBy}</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                    {new Date(selectedTask.reportedDate).toLocaleString()}
                  </div>
                </div>

                <div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>AI Classification</div>
                  <div style={{ fontWeight: 600, fontSize: '0.85rem', color: 'var(--green-700)' }}>
                    🤖 {selectedTask.aiClassification}
                  </div>
                </div>

                <div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>SLA Target Window</div>
                  <div style={{ fontWeight: 600, fontSize: '0.85rem', color: 'var(--orange-600)' }}>
                    {selectedTask.estimatedTime} (SLA active)
                  </div>
                </div>
              </div>

              {/* Status Updater Control */}
              <div style={{ borderTop: '1px solid var(--border-light)', paddingTop: '16px' }}>
                <div style={{ fontSize: '0.8rem', fontWeight: 700, marginBottom: '8px', color: 'var(--navy-800)' }}>
                  Update Task Lifecycle State:
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  {TASK_STATUSES.map(st => (
                    <button
                      key={st.id}
                      onClick={() => handleUpdateStatus(selectedTask.id, st.id)}
                      className={`btn btn-sm ${selectedTask.status === st.id ? 'btn-primary' : 'btn-outline'}`}
                    >
                      {st.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="modal-footer">
              <button onClick={() => setSelectedTask(null)} className="btn btn-outline">
                Close
              </button>
              <button
                onClick={() => setShowProofModal(true)}
                className="btn btn-accent flex items-center gap-1"
              >
                <Camera size={16} />
                <span>Upload Resolution Proof</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Proof of Action Modal */}
      {showProofModal && selectedTask && (
        <div className="modal-overlay" onClick={() => setShowProofModal(false)}>
          <div className="modal" style={{ maxWidth: '540px' }} onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div>
                <h3 style={{ fontSize: '1.1rem', fontWeight: 700 }}>Submit Proof of Action</h3>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Task {selectedTask.id} • {selectedTask.location}</div>
              </div>
              <button onClick={() => setShowProofModal(false)} className="btn-icon btn-ghost">
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSubmitProof}>
              <div className="modal-body" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {proofSubmitted ? (
                  <div style={{ textAlign: 'center', padding: '32px', color: 'var(--green-600)' }}>
                    <CheckCircle2 size={48} style={{ margin: '0 auto 12px' }} />
                    <h4 style={{ fontSize: '1.1rem', fontWeight: 700 }}>Proof Successfully Submitted!</h4>
                    <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                      ECO-SMART verification pipeline is reviewing metadata & geotagged evidence. Citizen will be notified with reward credits.
                    </p>
                  </div>
                ) : (
                  <>
                    <div style={{
                      border: '2px dashed var(--border-medium)',
                      padding: '24px',
                      borderRadius: '8px',
                      textAlign: 'center',
                      background: 'var(--grey-50)',
                      cursor: 'pointer'
                    }}>
                      <Camera size={32} style={{ color: 'var(--navy-600)', margin: '0 auto 8px' }} />
                      <div style={{ fontWeight: 600, fontSize: '0.85rem', color: 'var(--navy-800)' }}>
                        Drag & Drop Geotagged Cleanup Photos
                      </div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '4px' }}>
                        Supports JPG, PNG (Auto EXIF GPS timestamp verified)
                      </div>
                      <input type="file" style={{ display: 'none' }} id="proof-file" />
                      <label htmlFor="proof-file" className="btn btn-sm btn-outline" style={{ marginTop: '12px' }}>
                        Browse Device Files
                      </label>
                    </div>

                    <div className="form-group">
                      <label className="form-label">Material Recovered / Disposed (Estimate)</label>
                      <input
                        type="text"
                        className="form-input"
                        placeholder="e.g. 450 kg Mixed Waste, 120 kg Plastic"
                        defaultValue="380 kg Municipal Waste"
                      />
                    </div>

                    <div className="form-group">
                      <label className="form-label">Action Log / Notes</label>
                      <textarea
                        className="form-textarea"
                        placeholder="Describe action taken, disposal destination, or truck ID..."
                        value={proofNote}
                        onChange={(e) => setProofNote(e.target.value)}
                        rows={3}
                      />
                    </div>
                  </>
                )}
              </div>

              {!proofSubmitted && (
                <div className="modal-footer">
                  <button type="button" onClick={() => setShowProofModal(false)} className="btn btn-outline">
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-primary flex items-center gap-1">
                    <Send size={14} />
                    <span>Submit to ECO-SMART for Verification</span>
                  </button>
                </div>
              )}
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
