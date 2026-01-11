import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../src/context/AuthContext';
import { Icon } from '../src/components/Icon';
import { BottomNav } from '../src/components/BottomNav';

export const Profile: React.FC = () => {
    const { user, signOut } = useAuth();
    const navigate = useNavigate();

    const handleSignOut = async () => {
        try {
            await signOut();
            navigate('/login');
        } catch (error) {
            console.error('Error signing out:', error);
        }
    };

    if (!user) {
        navigate('/login');
        return null;
    }

    return (
        <div className="relative flex min-h-screen w-full flex-col max-w-[480px] mx-auto bg-gray-50 shadow-2xl overflow-x-hidden">
            <div className="bg-white p-6 pb-8 rounded-b-3xl shadow-sm z-10">
                <div className="flex items-center justify-between mb-6">
                    <h1 className="text-2xl font-bold text-gray-900">个人资料</h1>
                    <button onClick={handleSignOut} className="text-gray-500 hover:text-red-500 transition-colors">
                        <Icon name="logout" />
                    </button>
                </div>

                <div className="flex flex-col items-center">
                    <div className="w-24 h-24 bg-primary-green/10 rounded-full flex items-center justify-center mb-4 text-primary-green">
                        <Icon name="person" className="text-5xl" />
                    </div>
                    <h2 className="text-lg font-bold text-gray-900">{user.email?.split('@')[0]}</h2>
                    <p className="text-gray-500 text-sm">{user.email}</p>
                </div>
            </div>

            <div className="p-4 space-y-3">
                <div className="bg-white p-4 rounded-2xl shadow-sm flex items-center gap-3 cursor-pointer active:scale-[0.98] transition-transform">
                    <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center text-orange-600">
                        <Icon name="favorite" />
                    </div>
                    <div className="flex-1">
                        <h3 className="font-semibold text-gray-900">我的收藏</h3>
                        <p className="text-xs text-gray-500">你喜欢的毛孩子</p>
                    </div>
                    <Icon name="chevron_right" className="text-gray-400" />
                </div>

                <div className="bg-white p-4 rounded-2xl shadow-sm flex items-center gap-3 cursor-pointer active:scale-[0.98] transition-transform">
                    <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-600">
                        <Icon name="history" />
                    </div>
                    <div className="flex-1">
                        <h3 className="font-semibold text-gray-900">领养申请</h3>
                        <p className="text-xs text-gray-500">查看申请进度</p>
                    </div>
                    <Icon name="chevron_right" className="text-gray-400" />
                </div>

                <div className="bg-white p-4 rounded-2xl shadow-sm flex items-center gap-3 cursor-pointer active:scale-[0.98] transition-transform">
                    <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center text-purple-600">
                        <Icon name="settings" />
                    </div>
                    <div className="flex-1">
                        <h3 className="font-semibold text-gray-900">设置</h3>
                        <p className="text-xs text-gray-500">偏好设置</p>
                    </div>
                    <Icon name="chevron_right" className="text-gray-400" />
                </div>
            </div>

            <BottomNav />
        </div>
    );
};
