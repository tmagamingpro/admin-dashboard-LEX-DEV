import React from 'react';
import { Edit2, Trash2 } from 'lucide-react';

function ContactsTable({ contacts, onEdit, onDelete }) {
  if (!contacts.length) return <p>No contact messages found.</p>;

  return (
    <table className="min-w-full">
      <thead className="bg-gray-50">
        <tr>
          <th>Name</th>
          <th>Email</th>
          <th>Subject</th>
          <th>Message</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {contacts.map((c) => (
          <tr key={c.id} className="hover:bg-gray-50">
            <td>{c.name}</td>
            <td>{c.email}</td>
            <td>{c.subject}</td>
            <td>{c.message}</td>
            <td>
              <button onClick={() => onDelete(c.id)}><Trash2 className="w-4 h-4 text-red-500 ml-2" /></button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default ContactsTable;