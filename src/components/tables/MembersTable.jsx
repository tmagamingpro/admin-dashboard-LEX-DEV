import React from 'react';
import { Edit2, Trash2, Users } from 'lucide-react';

function MembersTable({ members, onEdit, onDelete }) {
  if (!members.length) return <p>No members available.</p>;

  return (
    <table className="min-w-full divide-y divide-gray-200">
      <thead className="bg-gray-50">
        <tr>
          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
          <th className="px-6 py-3">Position</th>
          <th className="px-6 py-3">LinkedIn</th>
          <th className="px-6 py-3">Description</th>
          <th className="px-6 py-3">Actions</th>
        </tr>
      </thead>
      <tbody>
        {members.map((m) => (
          <tr key={m.id} className="hover:bg-gray-50">
            <td className="px-6 py-2">{m.name}</td>
            <td>{m.position}</td>
            <td>{m.linkedin_url}</td>
            <td>{m.describe}</td>
            <td>
              <button onClick={() => onEdit(m)}><Edit2 className="w-4 h-4 text-blue-500" /></button>
              <button onClick={() => onDelete(m.id)}><Trash2 className="w-4 h-4 text-red-500 ml-2" /></button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default MembersTable;