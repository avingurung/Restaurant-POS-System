import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';
import { Table } from '../types/database';
import { Users, Plus } from 'lucide-react';

export function TableManagement() {
  const { userProfile } = useAuth();
  const [tables, setTables] = useState<Table[]>([]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newTable, setNewTable] = useState({ table_number: '', capacity: 4, section: '' });

  useEffect(() => {
    if (userProfile?.location_id) {
      loadTables();
      subscribeToTables();
    }
  }, [userProfile]);

  const loadTables = async () => {
    if (!userProfile?.location_id) return;

    try {
      const { data, error } = await supabase
        .from('tables')
        .select('*')
        .eq('location_id', userProfile.location_id)
        .order('table_number');

      if (error) throw error;
      setTables(data || []);
    } catch (error) {
      console.error('Error loading tables:', error);
    }
  };

  const subscribeToTables = () => {
    if (!userProfile?.location_id) return;

    const channel = supabase
      .channel('table-updates')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'tables',
          filter: `location_id=eq.${userProfile.location_id}`,
        },
        () => {
          loadTables();
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  };

  const updateTableStatus = async (tableId: string, status: string) => {
    try {
      const { error } = await supabase
        .from('tables')
        .update({ status, updated_at: new Date().toISOString() })
        .eq('id', tableId);

      if (error) throw error;
    } catch (error) {
      console.error('Error updating table:', error);
    }
  };

  const createTable = async () => {
    if (!userProfile?.location_id || !newTable.table_number) return;

    try {
      const { error } = await supabase.from('tables').insert({
        location_id: userProfile.location_id,
        table_number: newTable.table_number,
        capacity: newTable.capacity,
        section: newTable.section || null,
        status: 'available',
      });

      if (error) throw error;
      setShowAddModal(false);
      setNewTable({ table_number: '', capacity: 4, section: '' });
    } catch (error) {
      console.error('Error creating table:', error);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'available':
        return 'bg-green-100 border-green-400 text-green-800';
      case 'occupied':
        return 'bg-red-100 border-red-400 text-red-800';
      case 'reserved':
        return 'bg-amber-100 border-amber-400 text-amber-800';
      case 'cleaning':
        return 'bg-blue-100 border-blue-400 text-blue-800';
      default:
        return 'bg-gray-100 border-gray-400 text-gray-800';
    }
  };

  const getStatusLabel = (status: string) => {
    return status.charAt(0).toUpperCase() + status.slice(1);
  };

  return (
    <div className="h-screen flex flex-col bg-gray-50">
      <header className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold text-gray-800">Table Management</h1>
          <button
            onClick={() => setShowAddModal(true)}
            className="bg-teal-500 hover:bg-teal-600 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition"
          >
            <Plus className="w-5 h-5" />
            <span>Add Table</span>
          </button>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto p-6">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
          {tables.map((table) => (
            <div
              key={table.id}
              className={`border-2 rounded-xl p-6 transition hover:shadow-lg cursor-pointer ${getStatusColor(
                table.status
              )}`}
            >
              <div className="text-center space-y-3">
                <div>
                  <h3 className="text-2xl font-bold">Table {table.table_number}</h3>
                  {table.section && (
                    <p className="text-sm opacity-75">{table.section}</p>
                  )}
                </div>

                <div className="flex items-center justify-center space-x-1">
                  <Users className="w-4 h-4" />
                  <span className="text-sm font-medium">{table.capacity} seats</span>
                </div>

                <div className="pt-2">
                  <span className="text-xs font-semibold px-3 py-1 rounded-full bg-white bg-opacity-50">
                    {getStatusLabel(table.status)}
                  </span>
                </div>

                <div className="pt-2 space-y-1">
                  {table.status === 'available' && (
                    <button
                      onClick={() => updateTableStatus(table.id, 'occupied')}
                      className="w-full bg-red-500 hover:bg-red-600 text-white text-sm py-2 rounded-lg transition"
                    >
                      Seat Guests
                    </button>
                  )}
                  {table.status === 'occupied' && (
                    <>
                      <button
                        onClick={() => updateTableStatus(table.id, 'cleaning')}
                        className="w-full bg-blue-500 hover:bg-blue-600 text-white text-sm py-2 rounded-lg transition"
                      >
                        Clear Table
                      </button>
                    </>
                  )}
                  {table.status === 'cleaning' && (
                    <button
                      onClick={() => updateTableStatus(table.id, 'available')}
                      className="w-full bg-green-500 hover:bg-green-600 text-white text-sm py-2 rounded-lg transition"
                    >
                      Mark Available
                    </button>
                  )}
                  {table.status === 'reserved' && (
                    <button
                      onClick={() => updateTableStatus(table.id, 'occupied')}
                      className="w-full bg-red-500 hover:bg-red-600 text-white text-sm py-2 rounded-lg transition"
                    >
                      Seat Reserved
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {showAddModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-md">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Add New Table</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Table Number
                </label>
                <input
                  type="text"
                  value={newTable.table_number}
                  onChange={(e) =>
                    setNewTable({ ...newTable, table_number: e.target.value })
                  }
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500"
                  placeholder="e.g., 1, A1, VIP-1"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Capacity
                </label>
                <input
                  type="number"
                  value={newTable.capacity}
                  onChange={(e) =>
                    setNewTable({ ...newTable, capacity: parseInt(e.target.value) })
                  }
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500"
                  min="1"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Section (Optional)
                </label>
                <input
                  type="text"
                  value={newTable.section}
                  onChange={(e) => setNewTable({ ...newTable, section: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500"
                  placeholder="e.g., Main Dining, Patio"
                />
              </div>
              <div className="flex space-x-2 pt-2">
                <button
                  onClick={createTable}
                  className="flex-1 bg-teal-500 hover:bg-teal-600 text-white py-2 rounded-lg transition"
                >
                  Create Table
                </button>
                <button
                  onClick={() => setShowAddModal(false)}
                  className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800 py-2 rounded-lg transition"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
