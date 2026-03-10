import React, { useState } from 'react';
import { LayoutDashboard, ShoppingCart, Users, Truck, HardHat, Calendar, Bell, Search, ChevronRight } from 'lucide-react';

// KOMPONENTLARNI IMPORT QILISH (Shu joyiga diqqat qiling!)
import Warehouse from './components/Warehouse';
import Orders from './components/Orders'; // Bu fayl components papkasida bo'lishi shart
import Customers from './components/Customers'; // Bu ham
import Vehicles from './components/Vehicles';

function App() {
  const [menu, setMenu] = useState('sklad');

  return (
    <div className="flex min-h-screen bg-[#f4f7fe] text-slate-800 font-sans">

      {/* --- PREMIUM SIDEBAR --- */}
      <aside className="w-72 bg-white border-r border-gray-200/60 flex flex-col fixed h-full z-30 shadow-[20px_0_40px_rgba(0,0,0,0.02)]">
        <div className="p-9 flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-400 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-200 rotate-3">
            <span className="text-white font-black text-xl">S</span>
          </div>
          <div>
            <h1 className="text-xl font-black tracking-tight text-slate-800 leading-none">SUV<span className="text-blue-600">XERVIS</span></h1>
            <p className="text-[10px] text-slate-400 mt-1 uppercase tracking-[0.2em] font-bold italic">Premium CMS</p>
          </div>
        </div>

        <nav className="flex-1 px-6 space-y-2 mt-4">
          <MenuBtn icon={<LayoutDashboard size={19} />} label="Boshqaruv Paneli" active={menu === 'sklad'} onClick={() => setMenu('sklad')} />
          <MenuBtn icon={<ShoppingCart size={19} />} label="Buyurtmalar" active={menu === 'buyurtma'} onClick={() => setMenu('buyurtma')} />
          <MenuBtn icon={<Users size={19} />} label="Mijozlar Bazasi" active={menu === 'mijoz'} onClick={() => setMenu('mijoz')} />
          <MenuBtn icon={<Truck size={19} />} label="Logistika" active={menu === 'mashina'} onClick={() => setMenu('mashina')} />
          <MenuBtn icon={<HardHat size={19} />} label="Xodimlar" active={menu === 'xodim'} onClick={() => setMenu('xodim')} />
        </nav>

        <div className="p-8 mt-auto">
          <div className="bg-gradient-to-tr from-slate-900 to-slate-800 p-5 rounded-3xl relative overflow-hidden group">
            <div className="absolute -right-4 -top-4 w-20 h-20 bg-blue-500/20 rounded-full blur-2xl group-hover:bg-blue-500/40 transition-all"></div>
            <p className="text-xs text-slate-400 font-bold uppercase mb-3 tracking-widest">Yordam kerakmi?</p>
            <button className="w-full bg-white text-slate-900 py-2.5 rounded-xl text-xs font-bold shadow-xl hover:bg-blue-50 transition-all">Admin bilan bog'lanish</button>
          </div>
        </div>
      </aside>

      {/* --- MAIN CONTENT --- */}
      <main className="flex-1 ml-72">
        {/* Modern Header */}
        <header className="h-24 px-12 flex items-center justify-between sticky top-0 z-20 bg-[#f4f7fe]/80 backdrop-blur-md">
          <div className="flex items-center gap-4 bg-white border border-gray-200/50 px-5 py-2.5 rounded-2xl w-96 shadow-sm focus-within:ring-2 focus-within:ring-blue-500/20 transition-all">
            <Search size={18} className="text-slate-400" />
            <input type="text" placeholder="Qidiruv..." className="bg-transparent outline-none text-sm w-full font-medium" />
          </div>

          <div className="flex items-center gap-6">
            <div className="relative p-2.5 bg-white rounded-xl border border-gray-200/50 cursor-pointer hover:bg-gray-50 transition-all">
              <Bell size={20} className="text-slate-600" />
              <span className="absolute top-2 right-2.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
            </div>
            <div className="flex items-center gap-4 pl-6 border-l border-gray-200">
              <div className="text-right">
                <p className="text-sm font-bold text-slate-800">Abror Coder</p>
                <p className="text-[11px] text-green-500 font-bold uppercase tracking-tighter">Online</p>
              </div>
              <img src="https://ui-avatars.com/api/?name=Abror+Coder&background=0D8ABC&color=fff" className="w-12 h-12 rounded-2xl shadow-lg shadow-blue-100 ring-2 ring-white" alt="avatar" />
            </div>
          </div>
        </header>

        {/* --- KOMPONENTLARNI CHIQARISH JOYI --- */}
        <div className="px-12 pb-12">
          {menu === 'sklad' && <Warehouse />}
          {menu === 'buyurtma' && <Orders />}
          {menu === 'mijoz' && <Customers />}
          {menu === 'mashina' && <Vehicles />}
          {/* Xodimlar bo'limi hali yo'q bo'lsa, xabar chiqaramiz: */}
          {menu === 'xodim' && (
            <div className="p-20 text-center bg-white rounded-[32px] border border-gray-100 shadow-sm">
              <p className="text-slate-400 font-bold italic">Xodimlar bo'limi ustida ish olib borilmoqda...</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

function MenuBtn({ icon, label, active, onClick }) {
  return (
    <button onClick={onClick} className={`w-full flex items-center gap-4 px-5 py-4 rounded-2xl transition-all duration-300 group ${active ? 'bg-white shadow-[0_20px_40px_rgba(37,99,235,0.1)] text-blue-600' : 'text-slate-400 hover:text-slate-600 hover:translate-x-1'}`}>
      <div className={`${active ? 'bg-blue-600 text-white shadow-lg shadow-blue-200' : 'bg-slate-100 text-slate-400'} p-2 rounded-xl transition-all`}>
        {icon}
      </div>
      <span className="font-bold text-sm tracking-tight">{label}</span>
      {active && <ChevronRight size={16} className="ml-auto" />}
    </button>
  );
}

export default App;