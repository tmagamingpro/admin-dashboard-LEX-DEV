import React from 'react';
import { Edit2, Trash2 } from 'lucide-react';

function CategoriesTable({ categories, onEdit, onDelete}) {
  if (!categories.length) return <p>No categories available.</p>;

  return (
    <table className="min-w-full">
      <thead>
        <tr>
          <th>Name</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {categories.map((cat) => (
          <tr key={cat.id}>
            <td>{cat.name}</td>
            <td>
              <button onClick={() => onEdit(cat)}><Edit2 className="w-4 h-4 text-blue-500" /></button>
              <button onClick={() => onDelete(cat.id)}><Trash2 className="w-4 h-4 text-red-500 ml-2" /></button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default CategoriesTable;