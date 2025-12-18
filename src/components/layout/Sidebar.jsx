import React from 'react';

const tabs = [
  'dashboard',
  'members',
  'projects',
  'contacts',
  'categories',
  'stacks',
  'stackMembers',
  'blog'
];

function Sidebar({ activeTab, setActiveTab }) {
  return (
    <aside className="w-60 bg-white p-4 space-y-2 border-r">
      {tabs.map((tab) => (
        <button
          key={tab}
          onClick={() => setActiveTab(tab)}
          className={`block w-full text-left px-3 py-2 rounded hover:bg-gray-100 capitalize ${
            activeTab === tab ? 'bg-blue-100 text-blue-700 font-semibold' : 'text-gray-700'
          }`}
        >
          {tab}
        </button>
      ))}
    </aside>
  );
}

export default Sidebar;