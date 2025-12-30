
import React, { useEffect, useState } from 'react';
import { HardHat, ShieldCheck, Briefcase, Sparkles, AlertCircle, ArrowRight } from 'lucide-react';

interface LoginProps {
  onLoginSuccess: (userData: any) => void;
}

const Login: React.FC<LoginProps> = ({ onLoginSuccess }) => {
  const [isGoogleError, setIsGoogleError] = useState(false);

  useEffect(() => {
    // 初始化 Google 登入
    /* global google */
    try {
      if (typeof window !== 'undefined' && (window as any).google) {
        (window as any).google.accounts.id.initialize({
          client_id: "YOUR_GOOGLE_CLIENT_ID.apps.googleusercontent.com", // 這裡需要替換為真實 ID
          callback: handleCredentialResponse,
          auto_select: false,
        });
        (window as any).google.accounts.id.renderButton(
          document.getElementById("googleBtn"),
          { theme: "outline", size: "large", width: 320, text: "signin_with", shape: "pill" }
        );
      }
    } catch (e) {
      console.error("Google SDK Init Error:", e);
      setIsGoogleError(true);
    }
  }, []);

  const handleCredentialResponse = (response: any) => {
    try {
      const base64Url = response.credential.split('.')[1];
      const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
      const jsonPayload = decodeURIComponent(atob(base64).split('').map(function(c) {
        return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
      }).join(''));

      const userData = JSON.parse(jsonPayload);
      onLoginSuccess(userData);
    } catch (e) {
      console.error("JWT Decode Error:", e);
      setIsGoogleError(true);
    }
  };

  const simulateLogin = () => {
    onLoginSuccess({
      name: "測試管理員",
      email: "demo@buildtrack.ai",
      picture: "https://picsum.photos/seed/admin/100/100"
    });
  };

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center p-6 relative overflow-hidden font-sans">
      {/* 動態背景裝飾 */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-blue-600/10 blur-[120px] rounded-full animate-pulse"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-indigo-600/10 blur-[120px] rounded-full animate-pulse" style={{ animationDelay: '2s' }}></div>
      
      <div className="w-full max-w-md bg-slate-900/40 backdrop-blur-2xl border border-white/10 p-10 rounded-[2.5rem] shadow-2xl relative z-10 flex flex-col items-center">
        <div className="bg-gradient-to-br from-blue-500 to-indigo-600 p-4 rounded-2xl mb-8 shadow-2xl shadow-blue-500/30">
          <HardHat className="w-10 h-10 text-white" />
        </div>
        
        <h1 className="text-4xl font-black text-white mb-2 tracking-tighter">BuildTrack AI</h1>
        <p className="text-slate-400 text-sm mb-12 text-center font-medium">智慧工程專案管理系統 v2.0</p>

        <div className="space-y-6 w-full">
          {/* Google 登入按鈕容器 */}
          <div className="flex flex-col items-center gap-4">
            <div id="googleBtn" className="flex justify-center transition-opacity hover:opacity-90"></div>
            
            {/* 錯誤提示說明 */}
            <div className="bg-amber-500/10 border border-amber-500/20 p-4 rounded-2xl flex items-start gap-3 w-full">
              <AlertCircle className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
              <div className="text-xs text-amber-200/80 leading-relaxed">
                <p className="font-bold text-amber-500 mb-1 text-[13px]">開發者提醒：</p>
                目前尚未配置真實的 Google Client ID。若看到 401 錯誤，請使用下方的「訪客登入」進行測試。
              </div>
            </div>
          </div>
          
          <div className="relative py-4">
            <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-white/5"></div></div>
            <div className="relative flex justify-center text-[10px] font-black uppercase tracking-widest"><span className="bg-slate-900/0 px-4 text-slate-500">或是</span></div>
          </div>

          <button 
            onClick={simulateLogin}
            className="w-full py-4 px-6 bg-blue-600 hover:bg-blue-500 text-white rounded-2xl transition-all flex items-center justify-center gap-3 font-bold text-base group shadow-xl shadow-blue-900/20 active:scale-[0.98]"
          >
            快速訪客登入
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        <div className="mt-12 grid grid-cols-3 gap-6 w-full">
          {[
            { icon: ShieldCheck, label: '安全存取' },
            { icon: Briefcase, label: '專業管理' },
            { icon: Sparkles, label: 'AI 輔助' }
          ].map((item, idx) => (
            <div key={idx} className="flex flex-col items-center gap-2">
              <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center">
                <item.icon className="w-5 h-5 text-blue-400/50" />
              </div>
              <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">{item.label}</span>
            </div>
          ))}
        </div>

        <p className="mt-12 text-[10px] text-slate-600 text-center leading-relaxed">
          登入即代表您同意本系統的 <br /> 
          <a href="#" className="text-blue-500/80 hover:text-blue-400 underline decoration-blue-500/30">服務條款</a> 與 <a href="#" className="text-blue-500/80 hover:text-blue-400 underline decoration-blue-500/30">隱私權政策</a>
        </p>
      </div>
    </div>
  );
};

export default Login;
