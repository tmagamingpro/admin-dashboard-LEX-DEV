import React from 'react';
import { Edit2, Trash2 } from 'lucide-react';

function StackMembersTable({ stackMembers, onEdit, onDelete }) {
  if (!stackMembers.length) return <p>No stack-member relations found.</p>;

  return (
    <table className="min-w-full">
      <thead>
        <tr>
          <th>Member</th>
          <th>Stack</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {stackMembers.map((sm) => (
          <tr key={sm.id}>
            <td>{sm.members?.name}</td>
            <td>{sm.stacks?.name}</td>
            <td>
              <button onClick={() => onEdit(sm)}><Edit2 className="w-4 h-4 text-blue-500" /></button>
              <button onClick={() => onDelete(sm.id)}><Trash2 className="w-4 h-4 text-red-500 ml-2" /></button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default StackMembersTable;