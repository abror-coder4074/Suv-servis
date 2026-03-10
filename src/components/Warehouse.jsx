import React, { useState } from 'react';
import { Plus, Package, ArrowDownLeft, Trash2, Droplets } from 'lucide-react';

const Warehouse = () => {
    // 1. MA'LUMOTLARNI SAQLASH UCHUN STATE
    const [items, setItems] = useState([
        { id: 1, name: '18L Gazsiz Suv', qty: 3, date: '2024-03-10' },
        { id: 2, name: '5L Gazli Suv', qty: -8, date: '2024-03-10' }
    ]);

    const [selectedType, setSelectedType] = useState('18L Gazsiz Suv');
    const [quantity, setQuantity] = useState('');

    // 2. SUV QO'SHISH FUNKSIYASI
    const handleAdd = () => {
        if (!quantity || quantity <= 0) return alert("Miqdorni kiriting!");

        const newItem = {
            id: Date.now(),
            name: selectedType,
            qty: parseInt(quantity),
            date: new Date().toLocaleDateString()
        };

        setItems([newItem, ...items]); // Yangi suvni ro'yxat tepasiga qo'shish
        setQuantity(''); // Inputni tozalash
    };

    // 3. O'CHIRISH FUNKSIYASI
    const handleDelete = (id) => {
        setItems(items.filter(item => item.id !== id));
    };

    return (
        <div className="space-y-10 animate-in fade-in duration-500">

            {/* STATISTIKA KARTALARI */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-white p-8 rounded-[32px] shadow-sm border border-gray-100 flex items-center justify-between">
                    <div>
                        <p className="text-[11px] font-black text-slate-400 uppercase tracking-widest">Umumiy Zaxira</p>
                        <h3 className="text-4xl font-black text-slate-800">{items.reduce((acc, curr) => acc + curr.qty, 0)} dona</h3>
                    </div>
                    <div className="bg-blue-50 p-4 rounded-2xl text-blue-600"><Droplets size={32} /></div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 text-left">

                {/* QABUL QILISH FORMASI */}
                <div className="lg:col-span-1 bg-white p-8 rounded-[32px] shadow-lg border border-gray-100 h-fit">
                    <h2 className="text-xl font-black text-slate-800 mb-8 tracking-tight">Suv Qabul Qilish</h2>
                    <div className="space-y-6">
                        <div>
                            <label className="text-[11px] font-black text-slate-400 uppercase mb-3 block">Mahsulot turi</label>
                            <select
                                value={selectedType}
                                onChange={(e) => setSelectedType(e.target.value)}
                                className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-5 py-4 font-bold outline-none focus:ring-4 focus:ring-blue-500/10"
                            >
                                <option>18L Gazsiz Suv</option>
                                <option>5L Gazli Suv</option>
                                <option>19L Toza Suv</option>
                            </select>
                        </div>

                        <div>
                            <label className="text-[11px] font-black text-slate-400 uppercase mb-3 block">Miqdori (Dona)</label>
                            <input
                                type="number"
                                value={quantity}
                                onChange={(e) => setQuantity(e.target.value)}
                                placeholder="Masalan: 50"
                                className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-5 py-4 font-bold outline-none focus:ring-4 focus:ring-blue-500/10"
                            />
                        </div>

                        <button
                            onClick={handleAdd}
                            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-black py-5 rounded-2xl shadow-xl shadow-blue-200 transition-all active:scale-95 uppercase text-[13px] tracking-widest"
                        >
                            Qo'shish
                        </button>
                    </div>
                </div>

                {/* JADVAL - QABUL QILINGAN SUVLAR RO'YXATI */}
                <div className="lg:col-span-2 bg-white p-8 rounded-[32px] shadow-sm border border-gray-100 min-h-[400px]">
                    <h2 className="text-xl font-black text-slate-800 mb-8 tracking-tight">Ombor Harakati</h2>

                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead>
                                <tr className="text-[11px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-50">
                                    <th className="pb-4">Sana</th>
                                    <th className="pb-4">Mahsulot</th>
                                    <th className="pb-4">Miqdor</th>
                                    <th className="pb-4 text-right">Amal</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-50 text-left">
                                {items.length > 0 ? items.map((item) => (
                                    <tr key={item.id} className="group">
                                        <td className="py-5 text-sm font-bold text-slate-400">{item.date}</td>
                                        <td className="py-5">
                                            <div className="flex items-center gap-3 text-left">
                                                <div className="w-8 h-8 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center"><ArrowDownLeft size={14} /></div>
                                                <span className="text-sm font-black text-slate-700">{item.name}</span>
                                            </div>
                                        </td>
                                        <td className={`py-5 text-sm font-black ${item.qty > 0 ? 'text-green-500' : 'text-red-500'}`}>
                                            {item.qty > 0 ? `+${item.qty}` : item.qty}
                                        </td>
                                        <td className="py-5 text-right">
                                            <button onClick={() => handleDelete(item.id)} className="text-slate-300 hover:text-red-500 transition-colors">
                                                <Trash2 size={18} />
                                            </button>
                                        </td>
                                    </tr>
                                )) : (
                                    <tr>
                                        <td colSpan="4" className="py-10 text-center text-slate-400 font-bold">Hozircha hech narsa yo'q...</td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default Warehouse;