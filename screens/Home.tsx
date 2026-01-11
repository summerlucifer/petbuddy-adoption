import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { PETS as MOCK_PETS } from '../constants';
import { fetchPets } from '../src/utils/api';
import { Pet } from '../types';
import { Icon } from '../src/components/Icon';
import { BottomNav } from '../src/components/BottomNav';

import { useAuth } from '../src/context/AuthContext';

export const Home: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [pets, setPets] = useState<Pet[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadPets = async () => {
      try {
        const data = await fetchPets();
        if (data.length > 0) {
          setPets(data);
        } else {
          console.warn('Backend returned no pets (or failed), using mock data.');
          setPets(MOCK_PETS);
        }
      } catch (e) {
        console.error('Failed to load pets:', e);
        setPets(MOCK_PETS);
      } finally {
        setLoading(false);
      }
    };
    loadPets();
  }, []);

  return (
    <div className="relative flex min-h-screen w-full flex-col max-w-[480px] mx-auto bg-white shadow-2xl overflow-x-hidden">
      {/* Header */}
      <header className="flex items-center bg-white p-4 pb-2 justify-between sticky top-0 z-10">
        <div className="flex items-center gap-1">
          <Icon name="location_on" filled className="text-primary-green text-2xl" />
          <h2 className="text-[#111812] text-lg font-bold leading-tight tracking-tight">上海</h2>
          <Icon name="keyboard_arrow_down" className="text-[#111812] text-sm" />
        </div>
        <div className="flex items-center justify-end">
          <button
            onClick={() => navigate(user ? '/profile' : '/login')}
            className="flex items-center justify-center rounded-full w-10 h-10 bg-gray-100 hover:bg-gray-200 transition-colors"
          >
            <Icon name="person" className="text-[#111812]" />
          </button>
        </div>
      </header>

      {/* Search */}
      <div className="px-4 py-3">
        <label className="flex flex-col h-12 w-full relative">
          <div className="flex w-full flex-1 items-stretch rounded-full h-full bg-[#f6f8f6]">
            <div className="text-[#618968] flex border-none items-center justify-center pl-4 rounded-l-full">
              <Icon name="search" />
            </div>
            <input
              className="flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-r-full text-[#111812] focus:outline-0 focus:ring-0 border-none bg-transparent h-full placeholder:text-[#618968] px-4 pl-2 text-base font-normal"
              placeholder="搜索毛孩子..."
            />
          </div>
        </label>
      </div>

      {/* Categories */}
      <div className="flex gap-3 p-4 overflow-x-auto no-scrollbar">
        <button className="flex h-11 shrink-0 items-center justify-center gap-x-2 rounded-full bg-primary-green px-6 text-white shadow-sm active:scale-95 transition-transform">
          <Icon name="pets" />
          <p className="text-sm font-semibold">狗狗</p>
        </button>
        <button className="flex h-11 shrink-0 items-center justify-center gap-x-2 rounded-full bg-[#f6f8f6] px-6 text-[#111812] shadow-sm active:scale-95 transition-transform">
          <Icon name="pets" />
          <p className="text-sm font-medium">猫咪</p>
        </button>
      </div>

      {/* Section Title */}
      <div className="flex items-center justify-between px-4 pt-5 pb-3">
        <h2 className="text-[#111812] text-[20px] font-bold leading-tight">寻找新家的宠物</h2>
        <button className="text-primary-green text-sm font-semibold active:opacity-70">查看全部</button>
      </div>

      {/* Pet Grid */}
      <div className="grid grid-cols-2 gap-4 px-4 pb-28">
        {loading ? (
          <div className="col-span-2 text-center py-10 text-gray-500">加载中...</div>
        ) : pets.map((pet) => (
          <div
            key={pet.id}
            onClick={() => navigate(`/pet/${pet.id}`)}
            className="flex flex-col bg-white rounded-2xl overflow-hidden shadow-[0_2px_8px_rgba(0,0,0,0.04)] border border-gray-50 active:scale-[0.98] transition-all cursor-pointer"
          >
            <div
              className="relative w-full aspect-[3/4] bg-cover bg-center"
              style={{ backgroundImage: `url("${pet.image}")` }}
            >
              <button
                className="absolute top-3 right-3 bg-white/80 backdrop-blur-md rounded-full w-8 h-8 flex items-center justify-center shadow-sm"
                onClick={(e) => { e.stopPropagation(); /* Favorite logic */ }}
              >
                <Icon name="favorite" filled={false} className="text-gray-400 text-[20px]" />
              </button>
            </div>
            <div className="p-3">
              <p className="text-[#111812] text-base font-bold leading-tight mb-1 truncate">{pet.name}</p>
              <div className="flex flex-col gap-1">
                <div className="flex items-center gap-1 text-[#618968] text-xs font-medium">
                  <Icon name="schedule" className="text-[14px]" />
                  <span>{pet.age}</span>
                </div>
                <div className="flex items-center gap-1 text-[#618968] text-xs font-medium">
                  <Icon name="near_me" className="text-[14px]" />
                  <span>距离{pet.distance}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <BottomNav />
    </div>
  );
};