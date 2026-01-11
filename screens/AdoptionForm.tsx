import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Icon } from '../src/components/Icon';
import { PETS } from '../constants';
import { Message } from '../types';

export const AdoptionForm: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [step, setStep] = useState(1);

  // Step 1 State
  const [housing, setHousing] = useState<'house' | 'apartment' | 'other' | null>('house');
  const [hasExperience, setHasExperience] = useState<boolean | null>(true);
  const [reason, setReason] = useState('');

  // Step 2 State
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');

  const handleNext = () => {
    if (step < 3) {
      setStep(step + 1);
      window.scrollTo(0, 0);
    } else {
      // Submit logic
      // Simulate backend approval and notification
      const pet = PETS.find(p => p.id === id);

      const newMessage: Message = {
        id: Date.now().toString(),
        sender: pet?.shelter.name || '系统通知',
        avatar: pet?.shelter.logo || 'https://cdn-icons-png.flaticon.com/512/4712/4712035.png',
        content: `恭喜！您对 ${pet?.name || '毛孩子'} 的领养申请已通过初审。请尽快联系我们安排线下见面。`,
        time: '刚刚',
        unread: true,
        type: 'system'
      };

      const existingMessages = localStorage.getItem('petbuddy_messages');
      const messages = existingMessages ? JSON.parse(existingMessages) : [];
      localStorage.setItem('petbuddy_messages', JSON.stringify([newMessage, ...messages]));

      alert('提交成功！您的申请已通过初审，请查看消息通知。');
      navigate('/messages');
    }
  };

  const renderStep1 = () => (
    <div className="flex-1 px-4 space-y-8 pb-40">
      {/* Housing Section */}
      <section>
        <div className="flex items-center gap-2 mb-4">
          <h3 className="text-[#111812] text-lg font-bold leading-tight">当前住房类型</h3>
          <Icon name="info" className="text-gray-400 text-sm cursor-help" />
        </div>
        <div className="grid grid-cols-1 gap-3">
          <button
            onClick={() => setHousing('house')}
            className={`flex items-center justify-between p-4 rounded-xl border-2 transition-all ${housing === 'house' ? 'border-primary-green bg-primary-green/5' : 'border-gray-200 bg-white'}`}
          >
            <div className="flex items-center gap-3">
              <Icon name="home" className={housing === 'house' ? 'text-primary-green' : 'text-gray-400'} />
              <span className="font-semibold text-[#111812]">住宅</span>
            </div>
            {housing === 'house' && <Icon name="check_circle" filled className="text-primary-green" />}
          </button>
          <button
            onClick={() => setHousing('apartment')}
            className={`flex items-center justify-between p-4 rounded-xl border-2 transition-all ${housing === 'apartment' ? 'border-primary-green bg-primary-green/5' : 'border-gray-200 bg-white'}`}
          >
            <div className="flex items-center gap-3">
              <Icon name="apartment" className={housing === 'apartment' ? 'text-primary-green' : 'text-gray-400'} />
              <span className={`font-medium ${housing === 'apartment' ? 'font-semibold' : ''} text-[#111812]`}>公寓</span>
            </div>
            {housing === 'apartment' && <Icon name="check_circle" filled className="text-primary-green" />}
          </button>
          <button
            onClick={() => setHousing('other')}
            className={`flex items-center justify-between p-4 rounded-xl border-2 transition-all ${housing === 'other' ? 'border-primary-green bg-primary-green/5' : 'border-gray-200 bg-white'}`}
          >
            <div className="flex items-center gap-3">
              <Icon name="corporate_fare" className={housing === 'other' ? 'text-primary-green' : 'text-gray-400'} />
              <span className={`font-medium ${housing === 'other' ? 'font-semibold' : ''} text-[#111812]`}>其他</span>
            </div>
            {housing === 'other' && <Icon name="check_circle" filled className="text-primary-green" />}
          </button>
        </div>
      </section>

      {/* Experience Section */}
      <section>
        <div className="flex items-center gap-2 mb-4">
          <h3 className="text-[#111812] text-lg font-bold leading-tight">养宠经验</h3>
        </div>
        <p className="text-sm text-[#4b5563] mb-4">以前养过宠物吗？</p>
        <div className="flex gap-4">
          <button
            onClick={() => setHasExperience(false)}
            className={`flex-1 py-3 px-6 rounded-xl border transition-all ${hasExperience === false ? 'bg-primary-green text-white font-bold shadow-lg shadow-green-500/20 border-transparent' : 'border-gray-200 bg-white text-[#111812] font-medium'}`}
          >
            没有
          </button>
          <button
            onClick={() => setHasExperience(true)}
            className={`flex-1 py-3 px-6 rounded-xl border transition-all ${hasExperience === true ? 'bg-primary-green text-white font-bold shadow-lg shadow-green-500/20 border-transparent' : 'border-gray-200 bg-white text-[#111812] font-medium'}`}
          >
            有
          </button>
        </div>
      </section>

      {/* Reason Section */}
      <section>
        <div className="flex items-center gap-2 mb-4">
          <h3 className="text-[#111812] text-lg font-bold leading-tight">为什么想领养？</h3>
        </div>
        <div className="relative">
          <textarea
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            className="w-full min-h-[140px] p-4 rounded-xl border border-gray-200 bg-white text-[#111812] font-sans placeholder:text-gray-400 focus:ring-2 focus:ring-primary-green focus:border-transparent transition-all outline-none resize-none"
            placeholder="简单描述一下你能给新朋友提供的生活环境..."
            maxLength={500}
          ></textarea>
          <div className="absolute bottom-3 right-3 text-xs text-gray-400">
            {reason.length} / 500
          </div>
        </div>
      </section>
    </div>
  );

  const renderStep2 = () => (
    <div className="flex-1 px-4 space-y-8 pb-40">
      <section>
        <div className="flex items-center gap-2 mb-4">
          <h3 className="text-[#111812] text-lg font-bold leading-tight">基本信息</h3>
        </div>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">您的姓名</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full p-4 rounded-xl border border-gray-200 bg-white text-[#111812] focus:ring-2 focus:ring-primary-green focus:border-transparent outline-none"
              placeholder="请输入您的姓名"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">联系电话</label>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full p-4 rounded-xl border border-gray-200 bg-white text-[#111812] focus:ring-2 focus:ring-primary-green focus:border-transparent outline-none"
              placeholder="请输入手机号码"
            />
          </div>
        </div>
      </section>

      <section>
        <div className="flex items-center gap-2 mb-4">
          <h3 className="text-[#111812] text-lg font-bold leading-tight">居住地址</h3>
        </div>
        <textarea
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          className="w-full min-h-[100px] p-4 rounded-xl border border-gray-200 bg-white text-[#111812] focus:ring-2 focus:ring-primary-green focus:border-transparent outline-none resize-none"
          placeholder="请输入您的详细地址"
        />
      </section>
    </div>
  );

  const renderStep3 = () => (
    <div className="flex-1 px-4 space-y-8 pb-40">
      <div className="bg-green-50 rounded-2xl p-6 text-center mt-4">
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <Icon name="check" className="text-primary-green text-3xl" filled />
        </div>
        <h3 className="text-xl font-bold text-[#111812] mb-2">信息已确认</h3>
        <p className="text-gray-500 text-sm">请确认以下信息无误，提交后我们将尽快审核。</p>
      </div>

      <div className="space-y-4">
        <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
          <h4 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-3">申请人信息</h4>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-gray-600">姓名</span>
              <span className="font-medium text-[#111812]">{name || '未填写'}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">电话</span>
              <span className="font-medium text-[#111812]">{phone || '未填写'}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">住房</span>
              <span className="font-medium text-[#111812]">
                {housing === 'house' ? '住宅' : housing === 'apartment' ? '公寓' : '其他'}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="relative flex min-h-screen w-full flex-col max-w-[480px] mx-auto bg-white shadow-2xl overflow-x-hidden font-sans">
      {/* Header */}
      <div className="flex items-center bg-white p-4 pb-2 justify-between sticky top-0 z-10">
        <div
          onClick={() => {
            if (step > 1) {
              setStep(step - 1);
            } else {
              navigate(-1);
            }
          }}
          className="text-[#111812] flex size-12 shrink-0 items-center cursor-pointer active:opacity-50"
        >
          <Icon name="arrow_back_ios" className="text-lg" />
        </div>
        <h2 className="text-[#111812] text-lg font-bold leading-tight tracking-tight flex-1 text-center pr-12">领养申请</h2>
      </div>

      {/* Progress */}
      <div className="flex flex-col gap-3 p-4">
        <div className="flex gap-6 justify-between items-end">
          <p className="text-[#111812] text-base font-semibold leading-normal">
            {step === 1 ? '第一步：您的环境' : step === 2 ? '第二步：联系方式' : '第三步：确认申请'}
          </p>
          <p className="text-[#111812]/70 text-sm font-normal leading-normal">{step}/3</p>
        </div>
        <div className="rounded-full bg-[#dbe6dd] h-2 w-full overflow-hidden">
          <div
            className="h-full rounded-full bg-primary-green transition-all duration-300 ease-out"
            style={{ width: `${(step / 3) * 100}%` }}
          ></div>
        </div>
      </div>

      {step === 1 && (
        <div className="px-4">
          <h3 className="text-[#111812] tracking-tight text-2xl font-bold leading-tight pt-5 pb-2">向我们介绍一下你自己</h3>
          <p className="text-[#4b5563] text-sm font-normal leading-relaxed pb-6">
            这些问题能帮助我们确保你和未来的宠物完美契合。
          </p>
        </div>
      )}

      {/* Form Content */}
      {step === 1 && renderStep1()}
      {step === 2 && renderStep2()}
      {step === 3 && renderStep3()}

      {/* Footer Actions */}
      <div className="fixed bottom-0 left-0 right-0 max-w-[480px] mx-auto p-4 bg-white/80 backdrop-blur-md border-t border-gray-100 z-50">
        <div className="flex flex-col gap-3">
          <button
            onClick={handleNext}
            className="w-full bg-primary-green hover:bg-green-500 text-white font-bold py-4 rounded-xl text-lg transition-all active:scale-[0.98] shadow-lg shadow-green-500/20"
          >
            {step === 3 ? '提交申请' : '下一步'}
          </button>
          <button className="w-full text-gray-500 font-medium py-2 text-sm active:text-gray-700">
            稍后保存并完成
          </button>
        </div>
        <div className="h-4"></div>
      </div>
    </div>
  );
};