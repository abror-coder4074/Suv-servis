import React, { useState, useEffect } from 'react';
import { supabase } from '../supabaseClient';
import { UserPlus, Phone, MapPin, User, Search, Map, Trash2, Loader2 } from 'lucide-react';

export default function Customers() {
  const [customers, setCustomers] = useState([]);
  const [newCustomer, setNewCustomer] = useState({ name: '', phone: '', location: '' });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchCustomers();
  }, []);

  const fetchCustomers = async () => {
    const { data, error } = await supabase
      .from('customers')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) console.error("Yuklashda xato:", error.message);
    else setCustomers(data || []);
  };

  const addCustomer = async () => {
    // 1. Validatsiya
    if (!newCustomer.name.trim() || !newCustomer.phone.trim()) {
      return alert("Iltimos, ism va telefon raqamini to'liq kiriting!");
    }

    setLoading(true);

    // 2. Supabase-ga yuborish
    const { data, error } = await supabase
      .from('customers')
      .insert([
        {
          name: newCustomer.name,
          phone: newCustomer.phone,
          location: newCustomer.location
        }
      ])
      .select(); // Yangi qo'shilgan ma'lumotni qaytarib olish

    if (error) {
      console.error("Qo'shishda xato:", error.message);
      alert("Xatolik: " + error.message);
    } else {
      console.log("Muvaffaqiyatli qo'shildi:", data);
      setNewCustomer({ name: '', phone: '', location: '' });
      fetchCustomers(); // Ro'yxatni yangilash
    }
    setLoading(false);
  };

  return (
    <div className="animate-in fade-in duration-700 space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 text-left">
        <div>
          <h2 className="text-2xl font-black text-slate-800 tracking-tight">Mijozlar Boshqaruvi</h2>
          <p className="text-sm text-slate-400 font-bold italic">Jami bazada: {customers.length} ta mijoz</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* FORMA */}
        <div className="lg:col-span-1 bg-white p-8 rounded-[32px] shadow-lg border border-gray-50 h-fit text-left">
          <h3 className="text-lg font-black text-slate-800 mb-6 flex items-center gap-2">
            <UserPlus className="text-blue-600" size={20} /> Yangi Mijoz
          </h3>
          <div className="space-y-5">
            <div className="space-y-2">
              <label className="text-[11px] font-black text-slate-400 uppercase ml-1">F.I.SH</label>
              <input
                className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-5 py-4 text-sm font-black outline-none focus:ring-4 focus:ring-blue-500/10 transition-all"
                placeholder="Mijoz ismini yozing"
                value={newCustomer.name}
                onChange={e => setNewCustomer({ ...newCustomer, name: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <label className="text-[11px] font-black text-slate-400 uppercase ml-1">Telefon</label>
              <input
                className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-5 py-4 text-sm font-black outline-none focus:ring-4 focus:ring-blue-500/10 transition-all"
                placeholder="90 123 45 67"
                value={newCustomer.phone}
                onChange={e => setNewCustomer({ ...newCustomer, phone: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <label className="text-[11px] font-black text-slate-400 uppercase ml-1">Manzil (Link)</label>
              <input
                className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-5 py-4 text-sm font-black outline-none focus:ring-4 focus:ring-blue-500/10 transition-all"
                placeholder="Google Maps linki"
                value={newCustomer.location}
                onChange={e => setNewCustomer({ ...newCustomer, location: e.target.value })}
              />
            </div>
            <button
              onClick={addCustomer}
              disabled={loading}
              className="w-full bg-blue-600 text-white font-black py-5 rounded-2xl shadow-xl hover:bg-blue-700 disabled:bg-blue-300 transition-all uppercase text-[12px] flex items-center justify-center gap-2"
            >
              {loading ? <Loader2 className="animate-spin" size={18} /> : "Bazaga saqlash"}
            </button>
          </div>
        </div>

        {/* RO'YXAT */}
        <div className="lg:col-span-2 bg-white rounded-[32px] border border-gray-100 shadow-sm overflow-hidden min-h-[400px]">
          <div className="divide-y divide-slate-50">
            {customers.length > 0 ? (
              customers.map((customer) => (
                <div key={customer.id} className="p-6 hover:bg-slate-50/50 transition-all flex items-center justify-between group">
                  <div className="flex items-center gap-4 text-left">
                    <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center font-black">
                      {customer.name ? customer.name.charAt(0).toUpperCase() : '?'}
                    </div>
                    <div>
                      <h4 className="font-black text-slate-800">{customer.name}</h4>
                      <p className="text-xs text-slate-400 font-bold">{customer.phone}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {customer.location && (
                      <a href={customer.location} target="_blank" rel="noreferrer" className="p-2.5 bg-green-50 text-green-600 rounded-xl hover:bg-green-600 hover:text-white transition-all">
                        <Map size={18} />
                      </a>
                    )}
                  </div>
                </div>
              ))
            ) : (
              <div className="p-20 text-center text-slate-300 font-bold italic">
                Mijozlar topilmadi
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}