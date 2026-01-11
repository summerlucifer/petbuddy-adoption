import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { PETS as MOCK_PETS } from '../constants';
import { fetchPetById } from '../src/utils/api';
import { Pet } from '../types';
import { Icon } from '../src/components/Icon';

export const PetDetails: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [pet, setPet] = useState<Pet | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadPet = async () => {
      if (!id) return;
      try {
        const data = await fetchPetById(id);
        if (data) {
          setPet(data);
        } else {
          // Fallback to mock logic if API returns nothing (or 404 handled strictly)
          const mock = MOCK_PETS.find(p => p.id === id);
          if (mock) {
            console.warn(`Pet ${id} not found in backend, using mock.`);
            setPet(mock);
          } else {
            // Even mock didn't have it? Fallback to first mock as original code did?
            // "const pet = PETS.find(p => p.id === id) || PETS[0];"
            setPet(MOCK_PETS[0]);
          }
        }
      } catch (e) {
        console.error('Failed to load pet details:', e);
        const mock = MOCK_PETS.find(p => p.id === id) || MOCK_PETS[0];
        setPet(mock);
      } finally {
        setLoading(false);
      }
    };
    loadPet();
  }, [id]);

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center">加载中...</div>;
  }

  if (!pet) {
    return <div className="min-h-screen flex items-center justify-center">宠物未找到</div>;
  }

  const isOrangeTheme = pet.themeColor === 'orange';
  const themeColorText = isOrangeTheme ? 'text-[#FF7E5F]' : 'text-primary-green';
  const themeColorBg = isOrangeTheme ? 'bg-[#FF7E5F]' : 'bg-primary-green';
  const themeColorBorder = isOrangeTheme ? 'border-[#FF7E5F]' : 'border-primary-green';

  return (
    <div className="relative flex h-screen w-full flex-col bg-[#FFFBF9] overflow-x-hidden max-w-[480px] mx-auto">
      {/* Floating Header */}
      <div className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between p-4 pointer-events-none max-w-[480px] mx-auto">
        <button
          onClick={() => navigate(-1)}
          className="pointer-events-auto flex h-10 w-10 items-center justify-center rounded-full bg-white/90 backdrop-blur-md shadow-sm active:scale-95 transition-transform"
        >
          <Icon name="chevron_left" className="text-[#2D2422]" />
        </button>
        <div className="flex gap-2 text-sm font-medium">
          <button className="pointer-events-auto flex h-10 w-10 items-center justify-center rounded-full bg-white/90 backdrop-blur-md shadow-sm active:scale-95 transition-transform">
            <Icon name="share" className="text-[#2D2422]" />
          </button>
          <button className="pointer-events-auto flex h-10 w-10 items-center justify-center rounded-full bg-white/90 backdrop-blur-md shadow-sm active:scale-95 transition-transform">
            <Icon name="favorite" filled className="text-[#FF5F5F]" />
          </button>
        </div>
      </div>

      <main className="flex-1 overflow-y-auto pb-28 scroll-smooth no-scrollbar">
        {/* Image Carousel Mockup */}
        <div className="relative w-full">
          <div className="flex overflow-x-auto snap-x snap-mandatory no-scrollbar h-[420px]">
            {/* We duplicate image to simulate gallery */}
            <div className="min-w-full snap-center h-full bg-center bg-no-repeat bg-cover" style={{ backgroundImage: `url("${pet.image}")` }}></div>
            <div className="min-w-full snap-center h-full bg-center bg-no-repeat bg-cover" style={{ backgroundImage: `url("${pet.image}")` }}></div>
          </div>
          {/* Pagination dots */}
          <div className="absolute bottom-10 left-0 right-0 flex justify-center gap-1.5 z-10">
            <div className={`h-1.5 w-5 rounded-full ${themeColorBg}`}></div>
            <div className="h-1.5 w-1.5 rounded-full bg-white/60"></div>
            <div className="h-1.5 w-1.5 rounded-full bg-white/60"></div>
          </div>
          {/* Overlap Curve */}
          <div className="absolute -bottom-1 left-0 right-0 h-8 bg-[#FFFBF9] rounded-t-[32px]"></div>
        </div>

        <div className="px-6 relative bg-[#FFFBF9]">
          {/* Title Section */}
          <div className="flex justify-between items-end">
            <div>
              <h1 className="text-4xl font-black text-[#2D2422] tracking-tight">{pet.name.split(' ')[0]}</h1>
              <div className="flex items-center gap-1 text-gray-500 mt-2">
                <Icon name="location_on" className="text-base" />
                <p className="text-sm font-medium">{pet.location}</p>
              </div>
            </div>
            <div className={`${isOrangeTheme ? 'bg-[#FF7E5F]/10 text-[#FF7E5F]' : 'bg-[#13ec37]/10 text-[#13ec37]'} px-4 py-1.5 rounded-full text-sm font-bold`}>
              待领养
            </div>
          </div>

          {/* Tags */}
          <div className="flex gap-2 mt-6 overflow-x-auto no-scrollbar pb-1">
            {pet.tags.map((tag, idx) => (
              <div key={idx} className="flex items-center gap-1.5 bg-white border border-[#F3E9E5] px-4 py-2 rounded-full shrink-0">
                <Icon name={tag.includes('疫苗') ? 'verified' : tag.includes('绝育') ? 'check_circle' : 'contactless'} className={`${themeColorText} text-[18px]`} filled />
                <span className="text-sm font-medium text-[#2D2422]">{tag}</span>
              </div>
            ))}
          </div>

          {/* Grid Stats */}
          <div className="grid grid-cols-2 gap-4 mt-6">
            <div className="flex gap-3 rounded-2xl border border-[#F3E9E5] bg-white p-4 items-center shadow-sm">
              <div className={`h-10 w-10 rounded-xl ${isOrangeTheme ? 'bg-[#FF7E5F]/10' : 'bg-[#13ec37]/10'} flex items-center justify-center`}>
                <Icon name="pets" className={themeColorText} />
              </div>
              <div>
                <h2 className="text-[11px] text-gray-500 uppercase font-bold tracking-wider">品种</h2>
                <p className="text-base font-bold text-[#2D2422]">{pet.breed}</p>
              </div>
            </div>
            <div className="flex gap-3 rounded-2xl border border-[#F3E9E5] bg-white p-4 items-center shadow-sm">
              <div className={`h-10 w-10 rounded-xl ${isOrangeTheme ? 'bg-[#FF7E5F]/10' : 'bg-[#13ec37]/10'} flex items-center justify-center`}>
                <Icon name="event" className={themeColorText} />
              </div>
              <div>
                <h2 className="text-[11px] text-gray-500 uppercase font-bold tracking-wider">年龄</h2>
                <p className="text-base font-bold text-[#2D2422]">{pet.age}</p>
              </div>
            </div>
            <div className="flex gap-3 rounded-2xl border border-[#F3E9E5] bg-white p-4 items-center shadow-sm">
              <div className={`h-10 w-10 rounded-xl ${isOrangeTheme ? 'bg-[#FF7E5F]/10' : 'bg-[#13ec37]/10'} flex items-center justify-center`}>
                <Icon name="transgender" className={themeColorText} />
              </div>
              <div>
                <h2 className="text-[11px] text-gray-500 uppercase font-bold tracking-wider">性别</h2>
                <p className="text-base font-bold text-[#2D2422]">{pet.gender === 'Male' ? '公' : '母'}</p>
              </div>
            </div>
            <div className="flex gap-3 rounded-2xl border border-[#F3E9E5] bg-white p-4 items-center shadow-sm">
              <div className={`h-10 w-10 rounded-xl ${isOrangeTheme ? 'bg-[#FF7E5F]/10' : 'bg-[#13ec37]/10'} flex items-center justify-center`}>
                <Icon name="fitness_center" className={themeColorText} />
              </div>
              <div>
                <h2 className="text-[11px] text-gray-500 uppercase font-bold tracking-wider">体重</h2>
                <p className="text-base font-bold text-[#2D2422]">{pet.weight}</p>
              </div>
            </div>
          </div>

          {/* Shelter Info */}
          <div className={`mt-8 flex items-center justify-between p-4 rounded-2xl ${isOrangeTheme ? 'bg-[#FFF6F3] border-primary-orange/10' : 'bg-[#F0FDF4] border-primary-green/10'} border`}>
            <div className="flex items-center gap-3">
              <div className="h-12 w-12 rounded-full bg-cover ring-2 ring-white shadow-sm" style={{ backgroundImage: `url('${pet.shelter.logo}')` }}></div>
              <div>
                <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">救助站</p>
                <p className="text-[15px] font-bold text-[#2D2422]">{pet.shelter.name}</p>
              </div>
            </div>
            <button className={`bg-white ${themeColorText} px-4 py-2 rounded-xl text-xs font-bold shadow-sm active:scale-95 transition-transform`}>查看资料</button>
          </div>

          {/* About */}
          <div className="mt-8">
            <h2 className="text-xl font-bold text-[#2D2422] pb-3">关于我</h2>
            <div className="relative">
              <p className="text-gray-600 text-[15px] leading-relaxed font-light">
                {pet.description}
              </p>
              <button className={`mt-3 ${themeColorText} font-bold text-sm flex items-center gap-1 active:opacity-70`}>
                阅读更多
                <Icon name="keyboard_arrow_down" className="text-sm" />
              </button>
            </div>
          </div>

          {/* Shelter Note */}
          <div className={`mt-6 p-4 rounded-2xl ${isOrangeTheme ? 'bg-[#FF7E5F]/5 border-[#FF7E5F]/10' : 'bg-[#13ec37]/5 border-[#13ec37]/10'} border flex gap-3 mb-8`}>
            <Icon name="lightbulb" className={`${themeColorText} shrink-0`} />
            <div>
              <h3 className="text-sm font-bold text-[#2D2422]">救助站笔记</h3>
              <p className="text-sm text-gray-600 mt-1 leading-relaxed">{pet.shelter.note || '这只宠物正在等待它的新家。'}</p>
            </div>
          </div>
        </div>
      </main>

      {/* Sticky Bottom Bar */}
      <div className="fixed bottom-0 left-0 right-0 p-6 pb-10 bg-white/90 backdrop-blur-2xl border-t border-[#F3E9E5] flex gap-4 items-center max-w-[480px] mx-auto z-50">
        <button className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white border border-[#F3E9E5] shadow-sm active:scale-95 transition-transform">
          <Icon name="chat_bubble" className="text-[#2D2422]" />
        </button>
        <button
          onClick={() => navigate(`/apply/${pet.id}`)}
          className={`flex-1 h-14 ${themeColorBg} text-white font-bold text-lg rounded-2xl flex items-center justify-center gap-2 shadow-lg shadow-orange-500/30 active:scale-[0.98] transition-transform`}
        >
          <span>申请领养</span>
          <Icon name="favorite" className="text-xl" filled />
        </button>
      </div>
    </div>
  );
};