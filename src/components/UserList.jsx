import React, { useEffect, useState } from 'react';
import Table from 'react-bootstrap/Table';
import Button from 'react-bootstrap/Button';
import { getUsers, createUser, updateUser, deleteUser } from '../api/apiClient';
import UserForm from './UserForm';

export default function UserList() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [editing, setEditing] = useState(null);
  const [showForm, setShowForm] = useState(false);

  const fetch = async () => {
    setLoading(true);
    try {
      const data = await getUsers();
      setUsers(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetch(); }, []);

  const handleCreate = async (payload) => {
    await createUser(payload);
    setShowForm(false);
    fetch();
  };

  const handleUpdate = async (payload) => {
    await updateUser(editing.id, payload);
    setEditing(null);
    setShowForm(false);
    fetch();
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this user?')) return;
    await deleteUser(id);
    fetch();
  };

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h3>Users</h3>
        <div>
          <Button onClick={() => { setEditing(null); setShowForm((s) => !s); }}>
            {showForm ? 'Hide Form' : 'Add User'}
          </Button>
        </div>
      </div>

      {showForm && (
        <UserForm
          initialValues={editing ?? {}}
          onSubmit={editing ? handleUpdate : handleCreate}
          onCancel={() => { setShowForm(false); setEditing(null); }}
        />
      )}

      {loading ? <div>Loading...</div> : (
        <Table striped bordered hover>
          <thead>
            <tr>
              <th>ID</th>
              <th>First Name</th>
              <th>Last Name</th>
              <th>Phone</th>
              <th>Email</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            { users?.length > 0 ? users?.map((u) => (
              <tr key={u?.id}>
                <td>{u?.id}</td>
                <td>{u?.firstName}</td>
                <td>{u?.lastName}</td>
                <td>{u?.phone}</td>
                <td>{u?.email}</td>
                <td>
                  <Button size="sm" className="me-2" onClick={() => { setEditing(u); setShowForm(true); }}>Edit</Button>
                  <Button size="sm" variant="danger" onClick={() => handleDelete(u?.id)}>Delete</Button>
                </td>
              </tr>
            )):(<tr><td colSpan="6" className="text-center">No users found</td></tr>)}
          </tbody>
        </Table>
      )}
    </div>
  );
}
