import React, { createContext, useContext, useEffect, useState } from 'react';
import { Session, User } from '@supabase/supabase-js';
import { supabase, isSupabaseConfigured } from '../lib/supabaseClient';
import { Icon } from '../components/Icon';

interface AuthContextType {
    session: Session | null;
    user: User | null;
    loading: boolean;
    signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [session, setSession] = useState<Session | null>(null);
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Get initial session
        supabase.auth.getSession().then(({ data: { session } }) => {
            setSession(session);
            setUser(session?.user ?? null);
            setLoading(false);
        });

        // Listen for auth changes
        const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
            setSession(session);
            setUser(session?.user ?? null);
            setLoading(false);
        });

        return () => subscription.unsubscribe();
    }, []);

    const signOut = async () => {
        await supabase.auth.signOut();
    };

    const value = {
        session,
        user,
        loading,
        signOut,
    };

    if (!isSupabaseConfigured) {
        return (
            <div className="flex flex-col items-center justify-center min-h-screen p-6 bg-red-50 text-center">
                <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mb-4 text-red-600">
                    <Icon name="warning" className="text-3xl" />
                </div>
                <h1 className="text-xl font-bold text-gray-900 mb-2">配置缺失</h1>
                <p className="text-gray-600 mb-6">
                    请在 <code className="bg-white px-2 py-1 rounded border">.env.local</code> 文件中设置
                    <br />
                    <code className="text-red-600">VITE_SUPABASE_URL</code> 和 <code className="text-red-600">VITE_SUPABASE_ANON_KEY</code>。
                </p>
                <div className="bg-white p-4 rounded-xl border border-red-100 text-left text-sm font-mono max-w-full overflow-x-auto">
                    <p className="text-gray-400"># .env.local 示例</p>
                    <p>VITE_SUPABASE_URL=你的项目URL</p>
                    <p>VITE_SUPABASE_ANON_KEY=你的匿名Key</p>
                </div>
                <p className="mt-6 text-gray-400 text-xs">设置完成后，请刷新页面。</p>
            </div>
        );
    }

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};
