import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';
import { Order, OrderItem, MenuItem } from '../types/database';
import { Clock, CheckCircle } from 'lucide-react';

interface KitchenOrderItem extends OrderItem {
  menu_item: MenuItem;
}

interface KitchenOrder extends Order {
  order_items: KitchenOrderItem[];
}

export function KitchenDisplay() {
  const { userProfile } = useAuth();
  const [orders, setOrders] = useState<KitchenOrder[]>([]);

  useEffect(() => {
    if (userProfile?.location_id) {
      loadOrders();
      subscribeToOrders();
    }
  }, [userProfile]);

  const loadOrders = async () => {
    if (!userProfile?.location_id) return;

    try {
      const { data, error } = await supabase
        .from('orders')
        .select(`
          *,
          order_items (
            *,
            menu_item:menu_items (*)
          )
        `)
        .eq('location_id', userProfile.location_id)
        .in('status', ['confirmed', 'preparing'])
        .order('created_at', { ascending: true });

      if (error) throw error;
      setOrders(data as any || []);
    } catch (error) {
      console.error('Error loading orders:', error);
    }
  };

  const subscribeToOrders = () => {
    if (!userProfile?.location_id) return;

    const channel = supabase
      .channel('kitchen-orders')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'orders',
          filter: `location_id=eq.${userProfile.location_id}`,
        },
        () => {
          loadOrders();
        }
      )
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'order_items',
        },
        () => {
          loadOrders();
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  };

  const updateOrderStatus = async (orderId: string, status: string) => {
    try {
      const { error } = await supabase
        .from('orders')
        .update({ status, updated_at: new Date().toISOString() })
        .eq('id', orderId);

      if (error) throw error;
    } catch (error) {
      console.error('Error updating order:', error);
    }
  };

  const updateItemStatus = async (itemId: string, status: string) => {
    try {
      const { error } = await supabase
        .from('order_items')
        .update({ status, updated_at: new Date().toISOString() })
        .eq('id', itemId);

      if (error) throw error;
    } catch (error) {
      console.error('Error updating item:', error);
    }
  };

  const getTimeAgo = (timestamp: string) => {
    const seconds = Math.floor((Date.now() - new Date(timestamp).getTime()) / 1000);
    const minutes = Math.floor(seconds / 60);
    return minutes < 1 ? '<1m' : `${minutes}m`;
  };

  const getOrderColor = (createdAt: string) => {
    const minutes = Math.floor((Date.now() - new Date(createdAt).getTime()) / 60000);
    if (minutes > 15) return 'bg-red-50 border-red-300';
    if (minutes > 10) return 'bg-amber-50 border-amber-300';
    return 'bg-green-50 border-green-300';
  };

  return (
    <div className="h-screen flex flex-col bg-gray-100">
      <header className="bg-gray-900 text-white px-6 py-4">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold">Kitchen Display System</h1>
          <div className="text-sm">
            {orders.length} Active {orders.length === 1 ? 'Order' : 'Orders'}
          </div>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto p-6">
        {orders.length === 0 ? (
          <div className="flex items-center justify-center h-full">
            <div className="text-center">
              <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
              <p className="text-xl text-gray-600">All caught up!</p>
              <p className="text-gray-500">No pending orders</p>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {orders.map((order) => (
              <div
                key={order.id}
                className={`border-2 rounded-xl p-4 space-y-3 ${getOrderColor(
                  order.created_at
                )}`}
              >
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-xl font-bold text-gray-800">
                      {order.order_number}
                    </h3>
                    <p className="text-sm text-gray-600">
                      {order.order_type.replace('_', ' ')}
                      {order.table_id && ` - Table ${order.table_id}`}
                    </p>
                  </div>
                  <div className="flex items-center space-x-1 text-sm text-gray-600">
                    <Clock className="w-4 h-4" />
                    <span>{getTimeAgo(order.created_at)}</span>
                  </div>
                </div>

                <div className="space-y-2">
                  {order.order_items.map((item) => (
                    <div
                      key={item.id}
                      className="bg-white rounded-lg p-3 space-y-2"
                    >
                      <div className="flex justify-between items-start">
                        <div>
                          <p className="font-semibold text-gray-800">
                            {item.quantity}x {item.menu_item.name}
                          </p>
                          {item.special_instructions && (
                            <p className="text-sm text-red-600 mt-1">
                              Note: {item.special_instructions}
                            </p>
                          )}
                        </div>
                        <span
                          className={`px-2 py-1 rounded text-xs font-medium ${
                            item.status === 'ready'
                              ? 'bg-green-100 text-green-800'
                              : item.status === 'preparing'
                              ? 'bg-blue-100 text-blue-800'
                              : 'bg-gray-100 text-gray-800'
                          }`}
                        >
                          {item.status}
                        </span>
                      </div>

                      {item.status === 'pending' && (
                        <button
                          onClick={() => updateItemStatus(item.id, 'preparing')}
                          className="w-full bg-blue-500 hover:bg-blue-600 text-white text-sm py-2 rounded-lg transition"
                        >
                          Start Preparing
                        </button>
                      )}
                      {item.status === 'preparing' && (
                        <button
                          onClick={() => updateItemStatus(item.id, 'ready')}
                          className="w-full bg-green-500 hover:bg-green-600 text-white text-sm py-2 rounded-lg transition"
                        >
                          Mark Ready
                        </button>
                      )}
                    </div>
                  ))}
                </div>

                {order.status === 'confirmed' && (
                  <button
                    onClick={() => updateOrderStatus(order.id, 'preparing')}
                    className="w-full bg-blue-500 hover:bg-blue-600 text-white font-medium py-2 rounded-lg transition"
                  >
                    Start Order
                  </button>
                )}

                {order.status === 'preparing' &&
                  order.order_items.every((item) => item.status === 'ready') && (
                    <button
                      onClick={() => updateOrderStatus(order.id, 'ready')}
                      className="w-full bg-green-500 hover:bg-green-600 text-white font-medium py-2 rounded-lg transition"
                    >
                      Complete Order
                    </button>
                  )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
