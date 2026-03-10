import Header from '../components/Header';
import Footer from '../components/Footer';
import { User, Settings, CheckCircle, Shield, CreditCard, ChevronRight, LogOut } from 'lucide-react';

export default function Profile() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      
      <div className="flex-1 max-w-app w-full mx-auto px-4 md:px-8 py-12">
        <h1 className="text-3xl font-bold text-foreground mb-8">我的账户</h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Sidebar */}
          <div className="space-y-6">
            <div className="bg-card border border-border rounded-xl p-6 text-center shadow-sm">
              <div className="w-24 h-24 mx-auto bg-secondary rounded-full mb-4 overflow-hidden relative group">
                <img 
                  src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" 
                  alt="Avatar" 
                  className="w-full h-full object-cover"
                />
                 <div className="absolute inset-0 bg-black/30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
                    <span className="text-white text-xs font-bold">更换</span>
                 </div>
              </div>
              <h2 className="text-xl font-bold text-foreground">张三</h2>
              <p className="text-muted-foreground text-sm mb-4">加入于 2023年</p>
              
              <div className="flex justify-center gap-2 mb-6">
                <div className="bg-primary/10 text-primary px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1">
                   <Shield size={12} /> 已实名认证
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 border-t border-border pt-4">
                <div>
                   <div className="text-xl font-bold text-foreground">4.8</div>
                   <div className="text-xs text-muted-foreground">评分</div>
                </div>
                <div>
                   <div className="text-xl font-bold text-foreground">12</div>
                   <div className="text-xs text-muted-foreground">行程数</div>
                </div>
              </div>
            </div>

            <nav className="bg-card border border-border rounded-xl overflow-hidden">
               {['个人资料', '我的车辆', '支付设置', '安全中心'].map((item, i) => (
                 <a key={i} href="#" className="flex items-center justify-between p-4 hover:bg-secondary transition-colors border-b last:border-0 border-border">
                    <span className="font-medium">{item}</span>
                    <ChevronRight size={16} className="text-muted-foreground" />
                 </a>
               ))}
               <button className="w-full text-left p-4 hover:bg-destructive/10 text-destructive font-medium flex items-center pb-5">
                  <LogOut size={18} className="mr-2" /> 退出登录
               </button>
            </nav>
          </div>

          {/* Main Content */}
          <div className="md:col-span-2 space-y-8">
            {/* Recent Activity */}
            <div>
              <h3 className="text-xl font-bold mb-4">最近行程</h3>
              <div className="space-y-4">
                {/* Empty State visual for variety logic */}
                <div className="bg-card border border-border rounded-xl p-6 flex flex-col items-center justify-center text-center py-12">
                   <div className="bg-secondary p-4 rounded-full mb-4">
                      <Car size={32} className="text-muted-foreground" />
                   </div>
                   <h4 className="text-lg font-bold text-foreground mb-2">暂无未完成的行程</h4>
                   <p className="text-muted-foreground text-sm max-w-xs mx-auto mb-6">您目前没有正在进行或即将开始的拼车行程。</p>
                   <button className="bg-primary text-primary-foreground px-6 py-2 rounded-lg font-bold text-sm">去查找行程</button>
                </div>
              </div>
            </div>

            {/* Verifications */}
            <div>
               <h3 className="text-xl font-bold mb-4">信任验证</h3>
               <div className="bg-card border border-border rounded-xl divide-y divide-border">
                  <div className="p-4 flex items-center justify-between">
                     <div className="flex items-center gap-4">
                        <CheckCircle className="text-green-500" />
                        <div>
                           <div className="font-medium text-foreground">手机号</div>
                           <div className="text-xs text-muted-foreground">已验证</div>
                        </div>
                     </div>
                     <button className="text-xs font-medium text-muted-foreground bg-secondary px-3 py-1 rounded-full">修改</button>
                  </div>
                  <div className="p-4 flex items-center justify-between">
                     <div className="flex items-center gap-4">
                        <CheckCircle className="text-green-500" />
                        <div>
                           <div className="font-medium text-foreground">身份证明</div>
                           <div className="text-xs text-muted-foreground">已验证</div>
                        </div>
                     </div>
                  </div>
                  <div className="p-4 flex items-center justify-between">
                     <div className="flex items-center gap-4">
                        <div className="w-6 h-6 rounded-full border-2 border-muted-foreground/30"></div>
                        <div>
                           <div className="font-medium text-foreground">芝麻信用</div>
                           <div className="text-xs text-muted-foreground">未绑定</div>
                        </div>
                     </div>
                     <button className="text-xs font-bold text-primary hover:underline">去绑定</button>
                  </div>
               </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}