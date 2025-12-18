import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Bar } from 'react-chartjs-2';
import 'chart.js/auto';
import { Doughnut } from 'react-chartjs-2';

import Header from '../components/layout/Header';
import Sidebar from '../components/layout/Sidebar';
import FormFields from '../components/forms/FormFields';

import MembersTable from '../components/tables/MembersTable';
import ProjectsTable from '../components/tables/ProjectsTable';
import ContactsTable from '../components/tables/ContactsTable';
import CategoriesTable from '../components/tables/CategoriesTable';
import StacksTable from '../components/tables/StacksTable';
import StackMembersTable from '../components/tables/StackMembersTable';
import BlogTable from '../components/tables/BlogTable';

function AdminDashboard() {
  const [user, setUser] = useState(null);
  const [loginError, setLoginError] = useState('');
  const [emailInput, setEmailInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    if (emailInput === 'tes@gmail.com' && passwordInput === 'admin123') {
      setUser({ email: emailInput });
      setLoginError('');
    } else {
      setLoginError('Email or password is incorrect.');
    }
  };

  const handleLogout = () => {
    setUser(null);
    setEmailInput('');
    setPasswordInput('');
    setLoginError('');
  };
  
  const [activeTab, setActiveTab] = useState('dashboard');
  const [showForm, setShowForm] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [formData, setFormData] = useState({});
  const [showContactNotif, setShowContactNotif] = useState(true);

  const [members, setMembers] = useState([
    { id: 1, name: 'Aqua-tan', position: 'Frontend Dev', linkedin_url: 'https://linkedin.com/in/aqua', describe: 'Idol kamu selamanya~' }
  ]);

  const [projects, setProjects] = useState([]);
  
  const [contacts, setContacts] = useState([
     { id: 1, name: 'Hoshimachi Suisei', email: 'suisei@holo.jp', subject: 'Collab?', message: 'Yuk coding bareng~' },
      { id: 2, name: 'Aqua Minato', email: 'aquategar@holo.jp', subject: 'Project Proposal', message: 'Aku mau bikin game bareng kamu!' },
  ]);

  const [projectCategories, setProjectCategories] = useState([
    { id: 1, name: 'Website' },
    { id: 2, name: 'Mobile App' },
    { id: 3, name: 'Game' }
  ]);
  const [stacks, setStacks] = useState([]);
  const [stackMembers, setStackMembers] = useState([]);
  const [blogs, setBlogs] = useState([]);

  const [searchTerm, setSearchTerm] = useState('');
  const [sortOrder, setSortOrder] = useState('asc');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [itemsPerPage, setItemsPerPage] = useState(5);
  const [currentPage, setCurrentPage] = useState(1);

  const getTableName = (tab) => ({
    members: 'members',
    projects: 'projects',
    contacts: 'contacts',
    categories: 'project_categories',
    stacks: 'stacks',
    stackMembers: 'stack_members',
    blog: 'blog',
  })[tab];

  const openForm = (item = null) => {
    setEditingItem(item);
    setFormData(item || {});
    setShowForm(true);
  };

  const closeForm = () => {
    setEditingItem(null);
    setFormData({});
    setShowForm(false);
  };

  const validateForm = () => {
    return Object.values(formData).every((val) => val !== '');
  };

  const handleSave = () => {
    if (!validateForm()) {
      alert('Please fill in all fields');
      return;
    }
    const table = getTableName(activeTab);
    const dataSetter = {
      members: setMembers,
      projects: setProjects,
      contacts: setContacts,
      categories: setProjectCategories,
      stacks: setStacks,
      stackMembers: setStackMembers,
      blog: setBlogs,
    }[activeTab];
    const currentData = {
      members,
      projects,
      contacts,
      categories: projectCategories,
      stacks,
      stackMembers,
      blog: blogs,
    }[activeTab];
    let newData;
    if (editingItem) {
      newData = currentData.map((item) => item.id === editingItem.id ? formData : item);
    } else {
      const newId = Date.now();
      newData = [...currentData, { ...formData, id: newId }];
    }
    dataSetter(newData);
    setPopupMessage(editingItem ? 'Data updated successfully!' : 'Data added successfully!');
    closeForm();
  };

  const handleDelete = (id) => {
    const dataSetter = {
      members: setMembers,
      projects: setProjects,
      contacts: setContacts,
      categories: setProjectCategories,
      stacks: setStacks,
      stackMembers: setStackMembers,
      blog: setBlogs,
    }[activeTab];
    const currentData = {
      members,
      projects,
      contacts,
      categories: projectCategories,
      stacks,
      stackMembers,
      blog: blogs,
    }[activeTab];
    const newData = currentData.filter((item) => item.id !== id);
    dataSetter(newData);
  };

  const getFilteredData = () => {
    let data = {
      members,
      projects,
      contacts,
      categories: projectCategories,
      stacks,
      stackMembers,
      blog: blogs,
    }[activeTab] || [];

    if (activeTab === 'projects' && selectedCategory) {
      data = data.filter((p) => p.project_category_id === parseInt(selectedCategory));
    }

    return data.filter((item) =>
      Object.values(item).some((val) => val?.toString().toLowerCase().includes(searchTerm.toLowerCase()))
    ).sort((a, b) => {
      if (sortOrder === 'asc') {
        return (a.name || '').localeCompare(b.name || '');
      } else if (sortOrder === 'desc') {
        return (b.name || '').localeCompare(a.name || '');
      } else if (sortOrder === 'newest') {
        return b.id - a.id; 
      } else if (sortOrder === 'oldest') {
        return a.id - b.id;
      } else {
        return 0;
      }
    });
  };

  const paginatedData = () => {
    const data = getFilteredData();
    const start = (currentPage - 1) * itemsPerPage;
    return data.slice(start, start + itemsPerPage);
  };

  const chartData = {
  labels: ['Members', 'Projects', 'Contacts', 'Blogs'],
  datasets: [
    {
      label: 'Summary',
      data: [members.length, projects.length, contacts.length, blogs.length],
      backgroundColor: [
        '#2563EB', 
        '#10B981', 
        '#F59E0B', 
        '#6B7280'  
      ],
      borderColor: '#F9FAFB', 
      borderWidth: 2,
      cutout: '50%' 
    }
  ]
};

  const chartOptions = {
  plugins: {
    legend: {
      position: 'bottom',
      labels: {
        color: '#4B5563', // gray-600
        font: {
          size: 12,
        },
        boxWidth: 12,
        boxHeight: 12,
      }
    }
  },
  maintainAspectRatio: false
};

  const barChartData = {
  labels: ['Jumlah'],
  datasets: [
    {
      label: 'Members',
      data: [members.length],
      backgroundColor: '#2563EB',
    },
    {
      label: 'Projects',
      data: [projects.length],
      backgroundColor: '#10B981',
    },
    {
      label: 'Contacts',
      data: [contacts.length],
      backgroundColor: '#F59E0B',
    },
    {
      label: 'Blogs',
      data: [blogs.length],
      backgroundColor: '#6B7280',
    },
  ]
};


  const totalPages = Math.ceil(getFilteredData().length / itemsPerPage);

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white text-gray-800">
        <form onSubmit={handleLogin} className="bg-white p-8 rounded shadow-md w-full max-w-sm space-y-4">
          <h2 className="text-2xl font-bold">Admin Login</h2>
          {loginError && <p className="text-red-600 text-sm">{loginError}</p>}
          <input type="email" placeholder="Email" className="w-full border px-4 py-2 rounded" value={emailInput} onChange={(e) => setEmailInput(e.target.value)} required />
          <input type="password" placeholder="Password" className="w-full border px-4 py-2 rounded" value={passwordInput} onChange={(e) => setPasswordInput(e.target.value)} required />
          <button className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700">Login</button>
        </form>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white text-gray-800 flex">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      <div className="flex-1 flex flex-col">
        <Header user={user} onLogout={handleLogout} />
        <main className="p-8 bg-white flex-1 overflow-y-auto">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-3xl font-semibold capitalize">{activeTab}</h2>
            {activeTab !== 'dashboard' && activeTab !== 'contacts' &&(
              <button onClick={() => openForm()} className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-4 py-2 rounded-lg shadow">
                + Add {activeTab}
              </button>
            )}
          </div>

          {activeTab !== 'dashboard' && (
            <div className="flex gap-4 mb-4 items-center flex-wrap">
              <input type="text" placeholder="Search..." className="px-4 py-2 border rounded w-full md:w-auto" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
              <select className="px-4 py-2 border rounded" value={sortOrder} onChange={(e) => setSortOrder(e.target.value)}>
                <option value="asc">A-Z</option>
                <option value="desc">Z-A</option>
                <option value="newest">Terbaru</option>
                <option value="oldest">Terlama</option>
              </select>
              <select className="px-4 py-2 border rounded" value={itemsPerPage} onChange={(e) => setItemsPerPage(parseInt(e.target.value))}>
                <option value={5}>5 per page</option>
                <option value={10}>10 per page</option>
                <option value={20}>20 per page</option> 
              </select>
              {activeTab === 'projects' && (
                <div className="flex gap-2 flex-wrap">
                  <button onClick={() => setSelectedCategory('')} className={`px-3 py-1 border rounded ${selectedCategory === '' ? 'bg-blue-600 text-white' : 'bg-white'}`}>All</button>
                  {projectCategories.map((cat) => (
                    <button key={cat.id} onClick={() => setSelectedCategory(cat.id.toString())} className={`px-3 py-1 border rounded ${selectedCategory === cat.id.toString() ? 'bg-blue-600 text-white' : 'bg-white'}`}>{cat.name}</button>
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === 'dashboard' ? (
              <div className="bg-white rounded-lg shadow p-6">
                <h3 className="text-xl font-semibold mb-6">Welcome to the Admin Dashboard</h3>
                  {contacts.length > 0 && showContactNotif && (
                  <button
                    onClick={() => {
                      setActiveTab('contacts');
                      setShowContactNotif(false);
                    }}
                    className="bg-yellow-100 text-yellow-800 p-3 rounded-md mb-4 shadow w-full text-left hover:bg-yellow-200 transition"
                  >
                    🔔 Kamu punya {contacts.length} kontak masuk yang belum dicek! Klik untuk melihat
                  </button>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
                <div className="p-4 bg-orange-100 rounded shadow col-span-full">
                  <p className="text-sm text-gray-500">Last contact</p>
                  <p className="font-semibold">{contacts.length > 0 ? contacts[contacts.length - 1].name : 'No contact yet'}</p>
                </div>
              </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  <div className="bg-blue-100 text-blue-700 p-4 rounded shadow">
                    <h4 className="text-sm font-medium">Total Members</h4>
                    <p className="text-2xl font-bold">{members.length}</p>
                  </div>
                  <div className="bg-green-100 text-green-700 p-4 rounded shadow">
                    <h4 className="text-sm font-medium">Total Projects</h4>
                    <p className="text-2xl font-bold">{projects.length}</p>
                  </div>
                  <div className="bg-yellow-100 text-yellow-700 p-4 rounded shadow">
                    <h4 className="text-sm font-medium">Blog Posts</h4>
                    <p className="text-2xl font-bold">{blogs.length}</p>
                  </div>
                  <div className="bg-red-100 text-red-700 p-4 rounded shadow">
                    <h4 className="text-sm font-medium">Contacts Received</h4>
                    <p className="text-2xl font-bold">{contacts.length}</p>
                  </div>
                  <div className="bg-purple-100 text-purple-700 p-4 rounded shadow">
                    <h4 className="text-sm font-medium">Stacks Available</h4>
                    <p className="text-2xl font-bold">{stacks.length}</p>
                  </div>
                  <div className="bg-indigo-100 text-indigo-700 p-4 rounded shadow">
                    <h4 className="text-sm font-medium">Categories</h4>
                    <p className="text-2xl font-bold">{projectCategories.length}</p>
                  </div>
                  <div className="bg-white rounded-lg shadow p-4 max-w-sm mx-auto mb-6">
                  <h4 className="text-lg font-bold mb-4 text-center">📊 Project Summary</h4>
                  <div className="h-64 w-full">
                    <Doughnut data={chartData} options={chartOptions} />
                  </div>
                </div>
                <div className="bg-white rounded-lg shadow p-4 max-w-sm mx-auto mb-6">
                  <h4 className="text-lg font-bold mb-4 text-center">📶 Data Bar Chart</h4>
                  <div className="h-64 w-full">
                    <Bar data={barChartData} options={chartOptions} />
                  </div>
                </div>
                </div>
              </div>
              
            ) : (
            <motion.div
              key={currentPage + activeTab + selectedCategory + searchTerm + sortOrder}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3 }}
              className="bg-white rounded-lg shadow p-4"
            >
              {{
                members: (
                  <MembersTable
                    members={paginatedData()}
                    onEdit={openForm}
                    onDelete={handleDelete}
                  />
                ),
                projects: (
                  <ProjectsTable
                    projects={paginatedData()}
                    onEdit={openForm}
                    onDelete={handleDelete}
                  />
                ),
                contacts: (
                  <ContactsTable
                    contacts={paginatedData()}
                    onEdit={openForm}
                    onDelete={handleDelete}
                  />
                ),
                categories: (
                  <CategoriesTable
                    categories={paginatedData()}
                    onEdit={openForm}
                    onDelete={handleDelete}
                  />
                ),
                stacks: (
                  <StacksTable
                    stacks={paginatedData()}
                    onEdit={openForm}
                    onDelete={handleDelete}
                  />
                ),
                stackMembers: (
                  <StackMembersTable
                    stackMembers={paginatedData()}
                    onEdit={openForm}
                    onDelete={handleDelete}
                  />
                ),
                blog: (
                  <BlogTable
                    blogs={paginatedData()}
                    onEdit={openForm}
                    onDelete={handleDelete}
                  />
                )
              }[activeTab]}

              <div className="flex justify-between items-center mt-4">
                <button disabled={currentPage === 1} onClick={() => setCurrentPage((p) => p - 1)} className="px-4 py-2 rounded bg-gray-100 disabled:opacity-50">Prev</button>
                <span className="text-sm">Page {currentPage} of {totalPages}</span>
                <button disabled={currentPage === totalPages} onClick={() => setCurrentPage((p) => p + 1)} className="px-4 py-2 rounded bg-gray-100 disabled:opacity-50">Next</button>
              </div>
            </motion.div>
          )}
        </main>
      </div>

      {showForm && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50">
          <div className="bg-white rounded-lg shadow-2xl p-6 w-full max-w-md">
            <h3 className="text-xl font-bold mb-4">{editingItem ? 'Edit' : 'Add'} {activeTab}</h3>
            <FormFields activeTab={activeTab} formData={formData} setFormData={setFormData} members={members} projectCategories={projectCategories} stacks={stacks} />
            <div className="flex justify-end gap-3 mt-6">
              <button onClick={closeForm} className="px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-700 rounded-lg">Cancel</button>
              <button onClick={handleSave} className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg">Save</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminDashboard;