import Header from '../components/Header';
import Footer from '../components/Footer';
import { MapPin, Calendar, Clock, Car, ChevronRight } from 'lucide-react';

export default function OfferRide() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      
      <div className="flex-1 max-w-3xl w-full mx-auto px-4 md:px-8 py-12">
        <div className="text-center mb-10">
          <h1 className="text-3xl font-bold text-foreground mb-2">发布您的行程</h1>
          <p className="text-muted-foreground">分享空座，分摊油费，结识新朋友</p>
        </div>

        <div className="bg-card shadow-custom rounded-2xl overflow-hidden border border-border">
          <form className="divide-y divide-border">
            {/* Step 1: Route */}
            <div className="p-6 md:p-8 space-y-6">
              <h2 className="text-lg font-bold flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary text-sm font-bold">1</div>
                路线信息
              </h2>
              
              <div className="space-y-4 pl-10">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-muted-foreground">出发地</label>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-3 text-primary w-5 h-5" />
                      <input type="text" className="w-full pl-10 pr-4 py-3 bg-secondary rounded-xl font-medium focus:ring-2 focus:ring-primary/20 outline-none transition-all" placeholder="输入出发地" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-muted-foreground">目的地</label>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-3 text-destructive w-5 h-5" />
                      <input type="text" className="w-full pl-10 pr-4 py-3 bg-secondary rounded-xl font-medium focus:ring-2 focus:ring-primary/20 outline-none transition-all" placeholder="输入目的地" />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Step 2: Time */}
            <div className="p-6 md:p-8 space-y-6">
              <h2 className="text-lg font-bold flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary text-sm font-bold">2</div>
                时间安排
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pl-10">
                 <div className="relative">
                    <Calendar className="absolute left-3 top-3 text-muted-foreground w-5 h-5" />
                    <input type="date" className="w-full pl-10 pr-4 py-3 bg-secondary rounded-xl font-medium outline-none" />
                 </div>
                 <div className="relative">
                    <Clock className="absolute left-3 top-3 text-muted-foreground w-5 h-5" />
                    <input type="time" className="w-full pl-10 pr-4 py-3 bg-secondary rounded-xl font-medium outline-none" />
                 </div>
              </div>
            </div>

            {/* Step 3: Details */}
            <div className="p-6 md:p-8 space-y-6">
              <h2 className="text-lg font-bold flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary text-sm font-bold">3</div>
                行程详情
              </h2>

              <div className="space-y-6 pl-10">
                <div className="flex flex-col md:flex-row gap-6">
                  <div className="flex-1">
                    <label className="text-sm font-medium text-muted-foreground mb-2 block">每人价格 (¥)</label>
                    <input type="number" className="w-full px-4 py-3 bg-secondary rounded-xl font-medium outline-none" placeholder="建议价格 50-80" />
                  </div>
                  <div className="flex-1">
                    <label className="text-sm font-medium text-muted-foreground mb-2 block">提供座位</label>
                    <div className="flex items-center space-x-2">
                      {[1, 2, 3, 4].map(num => (
                        <button key={num} type="button" className={`w-10 h-10 rounded-lg font-bold transition-all ${num === 3 ? 'bg-primary text-white' : 'bg-secondary hover:bg-secondary/80'}`}>
                          {num}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
                
                <div>
                  <label className="text-sm font-medium text-muted-foreground mb-2 block">备注说明</label>
                  <textarea className="w-full px-4 py-3 bg-secondary rounded-xl font-medium outline-none h-24 resize-none" placeholder="例如：不吸烟，大件行李请提前联系，可带宠物..." />
                </div>
              </div>
            </div>

            {/* Submit */}
            <div className="p-6 md:p-8 bg-secondary/30">
              <button type="button" className="w-full bg-primary text-primary-foreground font-bold text-lg py-4 rounded-xl hover:opacity-90 transition-all shadow-lg flex items-center justify-center group">
                <Car className="mr-2 group-hover:scale-110 transition-transform" />
                立即发布行程
                <ChevronRight className="ml-1 opacity-70 group-hover:translate-x-1 transition-transform" />
              </button>
              <p className="text-center text-xs text-muted-foreground mt-4">
                发布即代表您同意我们的服务条款和隐私政策。
              </p>
            </div>
          </form>
        </div>
      </div>

      <Footer />
    </div>
  );
}