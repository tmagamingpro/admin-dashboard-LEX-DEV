import React from 'react';
import { Edit2, Trash2 } from 'lucide-react';

function BlogTable({ blogs, onEdit, onDelete }) {
  if (!blogs.length) return <p>No blog posts yet.</p>;

  return (
    <table className="min-w-full">
      <thead>
        <tr>
          <th>Title</th>
          <th>Author</th>
          <th>Created At</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {blogs.map((b) => (
          <tr key={b.id}>
            <td>{b.title}</td>
            <td>{b.members?.name}</td>
            <td>{new Date(b.created_at).toLocaleString()}</td>
            <td>
              <button onClick={() => onEdit(b)}><Edit2 className="w-4 h-4 text-blue-500" /></button>
              <button onClick={() => onDelete(b.id)}><Trash2 className="w-4 h-4 text-red-500 ml-2" /></button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default BlogTable;