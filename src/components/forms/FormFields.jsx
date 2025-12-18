import React from 'react';

function FormFields({ activeTab, formData, setFormData, members, projectCategories, stacks }) {
  const handleChange = (field, value) => {
    setFormData({ ...formData, [field]: value });
  };

  const renderInput = (label, field, type = 'text') => (
    <div className="mb-4">
      <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
      <input
        type={type}
        value={formData[field] || ''}
        onChange={(e) => handleChange(field, e.target.value)}
        className="w-full border px-3 py-2 rounded shadow-sm focus:outline-none focus:ring focus:border-blue-300"
      />
    </div>
  );

  const renderSelect = (label, field, options) => (
    <div className="mb-4">
      <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
      <select
        value={formData[field] || ''}
        onChange={(e) => handleChange(field, e.target.value)}
        className="w-full border px-3 py-2 rounded shadow-sm focus:outline-none focus:ring focus:border-blue-300"
      >
        <option value="">Select {label}</option>
        {options.map((opt) => (
          <option key={opt.id} value={opt.id}>{opt.name}</option>
        ))}
      </select>
    </div>
  );

  switch (activeTab) {
    case 'members':
      return (
        <>
          {renderInput('Name', 'name')}
          {renderInput('LinkedIn URL', 'linkedin_url')}
          {renderInput('Position', 'position')}
          {renderInput('Describe', 'describe')}
        </>
      );

    case 'projects':
      return (
        <>
          {renderInput('Name', 'name')}
          {renderSelect('Member', 'member_id', members)}
          {renderSelect('Category', 'project_category_id', projectCategories)}
          {renderInput('Framework', 'framework')}
          {renderInput('CMS', 'cms')}
          {renderInput('Project URL', 'url_project')}
          {renderInput('Image URL', 'project_image_url')}
        </>
      );

    case 'contacts':
      return (
        <>
          {renderInput('Name', 'name')}
          {renderInput('Email', 'email')}
          {renderInput('Subject', 'subject')}
          {renderInput('Message', 'message')}
        </>
      );

    case 'categories':
      return renderInput('Category Name', 'name');

    case 'stacks':
      return renderInput('Stack Name', 'name');

    case 'stackMembers':
      return (
        <>
          {renderSelect('Member', 'member_id', members)}
          {renderSelect('Stack', 'stack_id', stacks)}
        </>
      );

    case 'blog':
      return (
        <>
          {renderInput('Title', 'title')}
          {renderSelect('Author', 'author_id', members)}
          {renderInput('Content', 'content')}
        </>
      );

    default:
      return <p>No fields available.</p>;
  }
}

export default FormFields;