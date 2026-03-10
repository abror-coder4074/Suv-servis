import React, { useState, useEffect } from 'react';
import { supabase } from '../supabaseClient';
import { Car, User, Plus, Search, MoreVertical, Navigation, Fuel } from 'lucide-react';

export default function Vehicles() {
  const [cars, setCars] = useState([]);
  const [newCar, setNewCar] = useState({ number: '', driver: '' });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchCars();
  }, []);

  const fetchCars = async () => {
    let { data } = await supabase.from('vehicles').select('*');
    setCars(data || []);
  };

  const addCar = async () => {
    if (!newCar.number || !newCar.driver) return alert("Ma'lumotlarni to'ldiring!");
    setLoading(true);
    const { error } = await supabase.from('vehicles').insert([
      { car_number: newCar.number, driver_name: newCar.driver }
    ]);

    if (!error) {
      setNewCar({ number: '', driver: '' });
      fetchCars(); // Sahifani yangilamasdan ma'lumotni qayta yuklash
    }
    setLoading(false);
  };

  return (
    <div className="animate-in fade-in duration-700 space-y-8">

      {/* HEADER VA QIDIRUV */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black text-slate-800 tracking-tight text-left">Mashinalar Paneli</h2>
          <p className="text-sm text-slate-400 font-bold text-left italic">Jami: {cars.length} ta transport vositasi</p>
        </div>
        <div className="flex items-center gap-3 bg-white px-5 py-2.5 rounded-2xl border border-gray-100 shadow-sm">
          <Search size={18} className="text-slate-400" />
          <input type="text" placeholder="Mashina yoki haydovchini izlash..." className="outline-none text-sm font-medium bg-transparent w-64" />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">

        {/* YANGI MASHINA QO'SHISH FORMASI */}
        <div className="lg:col-span-1 bg-white p-8 rounded-[32px] shadow-lg border border-gray-50 h-fit text-left">
          <div className="flex items-center gap-3 mb-8">
            <div className="p-3 bg-blue-600 rounded-2xl text-white shadow-lg shadow-blue-200">
              <Plus size={20} />
            </div>
            <h3 className="text-lg font-black text-slate-800">Yangi Transport</h3>
          </div>

          <div className="space-y-6">
            <div>
              <label className="text-[11px] font-black text-slate-400 uppercase tracking-widest mb-2 block ml-1">Davlat Raqami</label>
              <input
                className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-5 py-4 text-sm font-black text-slate-700 outline-none focus:ring-4 focus:ring-blue-500/10 transition-all uppercase placeholder:normal-case"
                placeholder="Masalan: 01 A 777 AA"
                value={newCar.number}
                onChange={e => setNewCar({ ...newCar, number: e.target.value })}
              />
            </div>
            <div>
              <label className="text-[11px] font-black text-slate-400 uppercase tracking-widest mb-2 block ml-1">Haydovchi Ismi</label>
              <div className="relative">
                <input
                  className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-5 py-4 pl-12 text-sm font-black text-slate-700 outline-none focus:ring-4 focus:ring-blue-500/10 transition-all"
                  placeholder="Ism va familiya"
                  value={newCar.driver}
                  onChange={e => setNewCar({ ...newCar, driver: e.target.value })}
                />
                <User size={18} className="absolute left-4 top-4 text-slate-300" />
              </div>
            </div>
            <button
              onClick={addCar}
              disabled={loading}
              className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-300 text-white font-black py-5 rounded-2xl shadow-xl shadow-blue-200 transition-all active:scale-95 uppercase text-[12px] tracking-widest"
            >
              {loading ? "Saqlanmoqda..." : "Tizimga qo'shish"}
            </button>
          </div>
        </div>

        {/* MASHINALAR RO'YXATI - GRID */}
        <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6 content-start">
          {cars.map(car => (
            <div key={car.id} className="bg-white p-6 rounded-[32px] border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-500 group relative overflow-hidden text-left">
              {/* Dekorativ element */}
              <div className="absolute -right-4 -bottom-4 text-slate-50 group-hover:text-blue-50 transition-colors duration-500">
                <Car size={100} />
              </div>

              <div className="relative z-10">
                <div className="flex justify-between items-start mb-6">
                  <div className="bg-slate-900 text-white px-3 py-1.5 rounded-xl text-[12px] font-black tracking-widest shadow-lg">
                    {car.car_number}
                  </div>
                  <button className="text-slate-300 hover:text-slate-600"><MoreVertical size={20} /></button>
                </div>

                <div className="mb-6">
                  <h4 className="text-xl font-black text-slate-800 mb-1">{car.driver_name}</h4>
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-tighter">Hozirda aktiv yo'nalishda</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-slate-50 p-3 rounded-2xl flex items-center gap-3 group-hover:bg-white group-hover:shadow-sm transition-all border border-transparent group-hover:border-slate-100">
                    <div className="p-2 bg-blue-50 text-blue-600 rounded-lg"><Navigation size={14} /></div>
                    <span className="text-[11px] font-black text-slate-600">GPS Faol</span>
                  </div>
                  <div className="bg-slate-50 p-3 rounded-2xl flex items-center gap-3 group-hover:bg-white group-hover:shadow-sm transition-all border border-transparent group-hover:border-slate-100">
                    <div className="p-2 bg-orange-50 text-orange-600 rounded-lg"><Fuel size={14} /></div>
                    <span className="text-[11px] font-black text-slate-600">80% Yoqilg'i</span>
                  </div>
                </div>
              </div>
            </div>
          ))}

          {cars.length === 0 && (
            <div className="col-span-full py-20 bg-white rounded-[32px] border-2 border-dashed border-slate-100 flex flex-col items-center justify-center">
              <div className="p-6 bg-slate-50 rounded-full text-slate-200 mb-4">
                <Car size={48} />
              </div>
              <p className="text-slate-400 font-bold italic text-sm">Hali birorta ham mashina qo'shilmagan</p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}