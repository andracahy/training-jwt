import { useState, useEffect } from 'react';
import Head from 'next/head';

interface User {
  id: string;
  email: string;
  created_at: string;
  updated_at: string;
}

interface ApiResponse {
  success: boolean;
  data?: User | User[];
  total?: number;
  message?: string;
  errors?: Array<{ field: string; message: string }>;
}

export default function Home() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [submitting, setSubmitting] = useState(false);

  const apiUrl = process.env.NEXT_PUBLIC_API_URL;

  // Fetch all users
  const fetchUsers = async () => {
    try {
      setLoading(true);
      const response = await fetch(`${apiUrl}/api/users`);
      const result: ApiResponse = await response.json();

      if (result.success && Array.isArray(result.data)) {
        setUsers(result.data);
      } else {
        throw new Error(result.message || 'Gagal mengambil data users');
      }
    } catch (err) {
      console.error('Fetch users error:', err);
      setError('Gagal mengambil data users');
    } finally {
      setLoading(false);
    }
  };

  // Create or update user
  const saveUser = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validation based on mode (create vs edit)
    if (editingUser) {
      // Edit mode: email required, password optional
      if (!formData.email) {
        setError('Email harus diisi');
        return;
      }
    } else {
      // Create mode: email and password required
      if (!formData.email || !formData.password) {
        setError('Email dan password harus diisi');
        return;
      }
    }

    try {
      setSubmitting(true);
      setError(null);

      const url = editingUser 
        ? `${apiUrl}/api/users/${editingUser.id}`
        : `${apiUrl}/api/users`;
      
      const method = editingUser ? 'PUT' : 'POST';
      
      // Build request body based on mode
      let body;
      if (editingUser) {
        // Edit mode: only include password if it's not empty
        body = formData.password 
          ? { email: formData.email, password: formData.password }
          : { email: formData.email };
      } else {
        // Create mode: include both email and password
        body = { email: formData.email, password: formData.password };
      }

      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(body),
      });

      const result: ApiResponse = await response.json();

      if (result.success) {
        await fetchUsers();
        setShowForm(false);
        setEditingUser(null);
        setFormData({ email: '', password: '' });
      } else {
        if (result.errors) {
          setError(result.errors.map(err => err.message).join(', '));
        } else {
          setError(result.message || 'Gagal menyimpan user');
        }
      }
    } catch (err) {
      console.error('Save user error:', err);
      setError('Gagal menyimpan user');
    } finally {
      setSubmitting(false);
    }
  };

  // Delete user
  const deleteUser = async (userId: string, userEmail: string) => {
    if (!confirm(`Yakin ingin menghapus user ${userEmail}?`)) {
      return;
    }

    try {
      const response = await fetch(`${apiUrl}/api/users/${userId}`, {
        method: 'DELETE',
      });

      const result: ApiResponse = await response.json();

      if (result.success) {
        await fetchUsers();
      } else {
        setError(result.message || 'Gagal menghapus user');
      }
    } catch (err) {
      console.error('Delete user error:', err);
      setError('Gagal menghapus user');
    }
  };

  // Edit user
  const editUser = (user: User) => {
    setEditingUser(user);
    setFormData({ email: user.email, password: '' });
    setShowForm(true);
    setError(null);
  };

  // Cancel form
  const cancelForm = () => {
    setShowForm(false);
    setEditingUser(null);
    setFormData({ email: '', password: '' });
    setError(null);
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <>
      <Head>
        <title>User Management - JWT Training</title>
        <meta name="description" content="CRUD User Management System" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <div className="container">
        <main className="main">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
            <h1>👥 User Management System</h1>
            <button 
              onClick={() => {
                if (showForm) {
                  cancelForm();
                } else {
                  setShowForm(true);
                  setEditingUser(null);
                  setFormData({ email: '', password: '' });
                  setError(null);
                }
              }}
              style={{ 
                padding: '10px 20px', 
                backgroundColor: '#0070f3', 
                color: 'white', 
                border: 'none', 
                borderRadius: '5px',
                cursor: 'pointer'
              }}
            >
              {showForm ? 'Batal' : '+ Tambah User'}
            </button>
          </div>

          {error && (
            <div style={{ 
              padding: '1rem', 
              backgroundColor: '#ffe6e6', 
              border: '1px solid #ff9999', 
              borderRadius: '5px',
              marginBottom: '1rem',
              color: '#cc0000'
            }}>
              {error}
            </div>
          )}

          {showForm && (
            <div className="card" style={{ marginBottom: '2rem' }}>
              <h2>{editingUser ? 'Edit User' : 'Tambah User Baru'}</h2>
              <form onSubmit={saveUser}>
                <div style={{ marginBottom: '1rem' }}>
                  <label>Email:</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                    style={{
                      width: '100%',
                      padding: '0.5rem',
                      margin: '0.5rem 0',
                      border: '1px solid #ccc',
                      borderRadius: '4px'
                    }}
                  />
                </div>
                <div style={{ marginBottom: '1rem' }}>
                  <label>Password {editingUser && '(kosongkan jika tidak ingin mengubah)'}:</label>
                  <input
                    type="password"
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    required={!editingUser}
                    style={{
                      width: '100%',
                      padding: '0.5rem',
                      margin: '0.5rem 0',
                      border: '1px solid #ccc',
                      borderRadius: '4px'
                    }}
                  />
                </div>
                <div style={{ display: 'flex', gap: '10px' }}>
                  <button
                    type="submit"
                    disabled={submitting}
                    style={{
                      padding: '0.5rem 1rem',
                      backgroundColor: '#28a745',
                      color: 'white',
                      border: 'none',
                      borderRadius: '4px',
                      cursor: submitting ? 'not-allowed' : 'pointer'
                    }}
                  >
                    {submitting ? 'Menyimpan...' : (editingUser ? 'Update' : 'Simpan')}
                  </button>
                  <button
                    type="button"
                    onClick={cancelForm}
                    style={{
                      padding: '0.5rem 1rem',
                      backgroundColor: '#6c757d',
                      color: 'white',
                      border: 'none',
                      borderRadius: '4px',
                      cursor: 'pointer'
                    }}
                  >
                    Batal
                  </button>
                </div>
              </form>
            </div>
          )}

          <div className="card">
            <h2>Daftar Users ({users.length})</h2>
            
            {loading ? (
              <p>Loading...</p>
            ) : users.length === 0 ? (
              <p>Belum ada user yang terdaftar.</p>
            ) : (
              <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                  <thead>
                    <tr style={{ backgroundColor: '#f8f9fa' }}>
                      <th style={{ padding: '1rem', textAlign: 'left', border: '1px solid #dee2e6' }}>Email</th>
                      <th style={{ padding: '1rem', textAlign: 'left', border: '1px solid #dee2e6' }}>Dibuat</th>
                      <th style={{ padding: '1rem', textAlign: 'left', border: '1px solid #dee2e6' }}>Diupdate</th>
                      <th style={{ padding: '1rem', textAlign: 'center', border: '1px solid #dee2e6' }}>Aksi</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.map((user) => (
                      <tr key={user.id}>
                        <td style={{ padding: '1rem', border: '1px solid #dee2e6' }}>{user.email}</td>
                        <td style={{ padding: '1rem', border: '1px solid #dee2e6' }}>
                          {new Date(user.created_at).toLocaleString('id-ID')}
                        </td>
                        <td style={{ padding: '1rem', border: '1px solid #dee2e6' }}>
                          {new Date(user.updated_at).toLocaleString('id-ID')}
                        </td>
                        <td style={{ padding: '1rem', border: '1px solid #dee2e6', textAlign: 'center' }}>
                          <button
                            onClick={() => editUser(user)}
                            style={{
                              padding: '0.25rem 0.5rem',
                              backgroundColor: '#ffc107',
                              color: 'black',
                              border: 'none',
                              borderRadius: '3px',
                              marginRight: '0.5rem',
                              cursor: 'pointer'
                            }}
                          >
                            Edit
                          </button>
                          <button
                            onClick={() => deleteUser(user.id, user.email)}
                            style={{
                              padding: '0.25rem 0.5rem',
                              backgroundColor: '#dc3545',
                              color: 'white',
                              border: 'none',
                              borderRadius: '3px',
                              cursor: 'pointer'
                            }}
                          >
                            Hapus
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          <div style={{ marginTop: '2rem', textAlign: 'center', fontSize: '0.9rem', color: '#666' }}>
            <p>JWT Authentication Training Project - User Management System</p>
          </div>
        </main>
      </div>
    </>
  );
}