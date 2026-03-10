import React, { useState, useEffect } from 'react';
import { supabase } from '../supabaseClient';

export default function Orders() {
  const [customers, setCustomers] = useState([]);
  const [vehicles, setVehicles] = useState([]);
  const [order, setOrder] = useState({ customerId: '', vehicleId: '', water18L: 0, water5L: 0 });

  useEffect(() => {
    const fetchData = async () => {
      const { data: c } = await supabase.from('customers').select('id, full_name');
      const { data: v } = await supabase.from('vehicles').select('id, car_number');
      setCustomers(c || []);
      setVehicles(v || []);
    };
    fetchData();
  }, []);

  const handleShipment = async () => {
    if (!order.customerId || !order.vehicleId) {
      alert("Mijoz va mashinani tanlang!");
      return;
    }

    // 1. Buyurtmani saqlash
    const { error: orderError } = await supabase.from('orders').insert([
      { 
        customer_id: order.customerId, 
        vehicle_id: order.vehicleId, 
        water_18l_qty: order.water18L, 
        water_5l_qty: order.water5L 
      }
    ]);

    if (orderError) {
      alert("Xato: " + orderError.message);
      return;
    }

    // 2. Ombor qoldig'ini kamaytirish (Avtomatlashtirish)
    // 18L suvni ayirish
    if (order.water18L > 0) {
      const { data: wh } = await supabase.from('warehouse').select('stock_quantity').eq('water_name', '18L Gazsiz').single();
      await supabase.from('warehouse').update({ stock_quantity: wh.stock_quantity - order.water18L }).eq('water_name', '18L Gazsiz');
    }
    
    // 5L suvni ayirish
    if (order.water5L > 0) {
      const { data: wh5 } = await supabase.from('warehouse').select('stock_quantity').eq('water_name', '5L Gazli').single();
      await supabase.from('warehouse').update({ stock_quantity: wh5.stock_quantity - order.water5L }).eq('water_name', '5L Gazli');
    }

    alert("Mashinaga yuklandi va ombordan chegirildi!");
    setOrder({ customerId: '', vehicleId: '', water18L: 0, water5L: 0 });
  };

  return (
    <div className="max-w-xl mx-auto bg-white p-8 rounded-2xl shadow-xl border-t-4 border-green-500">
      <h2 className="text-2xl font-bold mb-6 text-gray-800 text-center">🚚 Suv Yuklash (Chiqim)</h2>
      
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-600 mb-1">Mashinani tanlang:</label>
          <select className="w-full p-3 border rounded-xl outline-none focus:ring-2 focus:ring-green-400" 
                  value={order.vehicleId} onChange={e => setOrder({...order, vehicleId: e.target.value})}>
            <option value="">-- Mashina raqami --</option>
            {vehicles.map(v => <option key={v.id} value={v.id}>{v.car_number}</option>)}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-600 mb-1">Mijozni tanlang:</label>
          <select className="w-full p-3 border rounded-xl outline-none focus:ring-2 focus:ring-green-400"
                  value={order.customerId} onChange={e => setOrder({...order, customerId: e.target.value})}>
            <option value="">-- Mijoz ismi --</option>
            {customers.map(c => <option key={c.id} value={c.id}>{c.full_name}</option>)}
          </select>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">18L soni:</label>
            <input type="number" className="w-full p-3 border rounded-xl outline-none focus:ring-2 focus:ring-green-400"
                   value={order.water18L} onChange={e => setOrder({...order, water18L: parseInt(e.target.value) || 0})} />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">5L soni:</label>
            <input type="number" className="w-full p-3 border rounded-xl outline-none focus:ring-2 focus:ring-green-400"
                   value={order.water5L} onChange={e => setOrder({...order, water5L: parseInt(e.target.value) || 0})} />
          </div>
        </div>

        <button onClick={handleShipment} className="w-full bg-green-600 hover:bg-green-700 text-white font-black py-4 rounded-xl mt-4 shadow-lg transition duration-200">
          TASDIQLASH VA YUKLASH
        </button>
      </div>
    </div>
  );
}