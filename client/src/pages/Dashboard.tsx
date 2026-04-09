import React, { useEffect, useState } from 'react';
import api from '../services/api';
import Navbar from '../components/Navbar';
import { useAuth } from '../context/AuthContext';
import { Plus, Users, Trash2, Edit2 } from 'lucide-react';

interface Team {
    id: string;
    name: string;
    description: string;
    members: any[];
}

const Dashboard = () => {
    const [teams, setTeams] = useState<Team[]>([]);
    const [showAddTeam, setShowAddTeam] = useState(false);
    const [editingTeam, setEditingTeam] = useState<Team | null>(null);
    const [newTeam, setNewTeam] = useState({ name: '', description: '' });
    const { user } = useAuth();

    const fetchTeams = async () => {
        try {
            const response = await api.get('/teams');
            setTeams(response.data);
        } catch (error) {
            console.error('Error fetching teams');
        }
    };

    useEffect(() => {
        fetchTeams();
    }, []);

    const handleCreateTeam = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            if (editingTeam) {
                await api.patch(`/teams/${editingTeam.id}`, newTeam);
            } else {
                await api.post('/teams', newTeam);
            }
            setNewTeam({ name: '', description: '' });
            setShowAddTeam(false);
            setEditingTeam(null);
            fetchTeams();
        } catch (error) {
            alert('Error saving team');
        }
    };

    const handleDeleteTeam = async (teamId: string) => {
        if (!window.confirm('Are you sure you want to delete this team?')) return;
        try {
            await api.delete(`/teams/${teamId}`);
            fetchTeams();
        } catch (error) {
            alert('Error deleting team');
        }
    };

    const startEdit = (team: Team) => {
        setEditingTeam(team);
        setNewTeam({ name: team.name, description: team.description });
        setShowAddTeam(true);
    };

    return (
        <div>
            <Navbar />
            <main className="container">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                        <h1>Dashboard</h1>
                        <p style={{ color: 'var(--text-muted)' }}>Manage your teams and collaborations</p>
                    </div>
                    <button className="btn btn-primary" style={{ width: 'auto' }} onClick={() => { setShowAddTeam(!showAddTeam); setEditingTeam(null); setNewTeam({ name: '', description: '' }); }}>
                        <Plus size={18} />
                        New Team
                    </button>
                </div>

                {showAddTeam && (
                    <div className="auth-card" style={{ maxWidth: '100%', marginTop: '2rem' }}>
                        <h3>{editingTeam ? 'Update Team' : 'Create New Team'}</h3>
                        <form onSubmit={handleCreateTeam} style={{ marginTop: '1rem' }}>
                            <div className="form-group">
                                <label>Team Name</label>
                                <input
                                    type="text"
                                    value={newTeam.name}
                                    onChange={(e) => setNewTeam({ ...newTeam, name: e.target.value })}
                                    required
                                />
                            </div>
                            <div className="form-group">
                                <label>Description</label>
                                <input
                                    type="text"
                                    value={newTeam.description}
                                    onChange={(e) => setNewTeam({ ...newTeam, description: e.target.value })}
                                />
                            </div>
                            <div style={{ display: 'flex', gap: '1rem' }}>
                                <button type="submit" className="btn btn-primary">{editingTeam ? 'Update' : 'Create'} Team</button>
                                <button type="button" className="btn btn-ghost" onClick={() => { setShowAddTeam(false); setEditingTeam(null); }}>Cancel</button>
                            </div>
                        </form>
                    </div>
                )}

                <div className="team-grid">
                    {teams.map(team => (
                        <div key={team.id} className="team-card">
                            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                <h3>{team.name}</h3>
                                <div style={{ display: 'flex', gap: '0.5rem' }}>
                                    {(user?.role === 'ADMIN' || user?.role === 'MANAGER') && (
                                        <>
                                            <button onClick={() => startEdit(team)} className="btn-icon" title="Edit"><Edit2 size={16} /></button>
                                            <button onClick={() => handleDeleteTeam(team.id)} className="btn-icon btn-icon-danger" title="Delete"><Trash2 size={16} /></button>
                                        </>
                                    )}
                                    <Users size={20} color="var(--primary)" />
                                </div>
                            </div>
                            <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', marginTop: '0.5rem' }}>{team.description}</p>

                            <div style={{ marginTop: '1.5rem' }}>
                                <h4 style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--text-muted)' }}>Members ({team.members.length})</h4>
                                <div style={{ marginTop: '0.5rem' }}>
                                    {team.members.map((m: any) => (
                                        <div key={m.id} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem', marginBottom: '0.25rem' }}>
                                            <span>{m.user.name || m.user.email}</span>
                                            <span className={`badge badge-${m.role.toLowerCase()}`} style={{ fontSize: '0.65rem' }}>{m.role}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                    {teams.length === 0 && (
                        <div style={{ gridColumn: '1/-1', textAlign: 'center', padding: '4rem', background: 'var(--card-bg)', borderRadius: '1rem' }}>
                            <Users size={48} color="var(--text-muted)" style={{ marginBottom: '1rem' }} />
                            <h3>No teams found</h3>
                            <p>Create a new team to get started</p>
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
};

export default Dashboard;
