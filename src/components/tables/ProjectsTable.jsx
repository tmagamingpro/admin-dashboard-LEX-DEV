import React from 'react';
import { Edit2, Trash2 } from 'lucide-react';

function ProjectsTable({ projects, onEdit, onDelete}) {
  if (!projects.length) return <p>No projects available.</p>;

  return (
    <table className="min-w-full">
      <thead className="bg-gray-50">
        <tr>
          <th className="px-4 py-2">Name</th>
          <th>Member</th>
          <th>Category</th>
          <th>Framework</th>
          <th>CMS</th>
          <th>URL</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {projects.map((p) => (
          <tr key={p.id} className="hover:bg-gray-50">
            <td>{p.name}</td>
            <td>{p.members?.name}</td>
            <td>{p.project_categories?.name}</td>
            <td>{p.framework}</td>
            <td>{p.cms}</td>
            <td>{p.url_project}</td>
            <td>
              <button onClick={() => onEdit(p)}><Edit2 className="w-4 h-4 text-blue-500" /></button>
              <button onClick={() => onDelete(p.id)}><Trash2 className="w-4 h-4 text-red-500 ml-2" /></button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default ProjectsTable;