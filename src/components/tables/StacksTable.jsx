import React from 'react';
import { Edit2, Trash2 } from 'lucide-react';

function StacksTable({ stacks, onEdit, onDelete }) {
  if (!stacks.length) return <p>No stacks available.</p>;

  return (
    <table className="min-w-full">
      <thead>
        <tr>
          <th>Name</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {stacks.map((s) =~ (
          <tr key={s.id}>
            <td>{s.name}</td>
            <td>
              <button onClick={() => onEdit(s)}><Edit2 className="w-4 h-4 text-blue-500" /></button>
              <button onClick={() => onDelete(s.id)}><Trash2 className="w-4 h-4 text-red-500 ml-2" /></button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default StacksTable;