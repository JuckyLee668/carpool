import Header from '../components/Header';
import Footer from '../components/Footer';
import SearchForm from '../components/SearchForm';
import FeatureSection from '../components/FeatureSection';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="relative pt-12 pb-20 md:pt-20 md:pb-32 px-4 md:px-8 bg-gradient-to-b from-accent/50 to-background overflow-hidden">
        {/* Background blobs */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
          <div className="absolute -top-[20%] -right-[10%] w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl"></div>
          <div className="absolute top-[20%] -left-[10%] w-[400px] h-[400px] bg-blue-400/5 rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-app mx-auto relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h1 className="text-4xl md:text-6xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-foreground to-foreground/70 mb-6 tracking-tight">
              人找车，车找人<br/>让出行更简单
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-8">
              连接数百万乘客与车主，共享旅程，分摊成本，结识新朋友。
            </p>
          </div>

          <div className="max-w-4xl mx-auto -mb-24 md:-mb-32 relative z-20">
             <SearchForm />
          </div>
        </div>
      </section>

      {/* Spacer for SearchForm overlap */}
      <div className="h-24 md:h-32 bg-background"></div>

      {/* Popular Routes Preview */}
      <section className="py-16 bg-background max-w-app mx-auto px-4 md:px-8 w-full">
        <div className="flex justify-between items-end mb-8">
          <div>
             <h2 className="text-2xl font-bold text-foreground">热门路线</h2>
             <p className="text-muted-foreground mt-1">最受欢迎的每日通勤与周末出游路线</p>
          </div>
          <Link to="/find" className="hidden md:flex items-center text-primary font-medium hover:underline">
            查看更多 <ArrowRight size={16} className="ml-1" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {['北京 → 天津', '上海 → 杭州', '广州 → 深圳'].map((route, i) => (
            <Link key={i} to="/find" className="group bg-card border border-border rounded-xl p-4 hover:shadow-custom hover:border-primary/30 transition-all flex items-center justify-between">
              <span className="font-bold text-lg text-foreground group-hover:text-primary transition-colors">{route}</span>
              <div className="bg-secondary p-2 rounded-full group-hover:bg-primary group-hover:text-white transition-colors">
                 <ArrowRight size={16} />
              </div>
            </Link>
          ))}
        </div>
      </section>

      <FeatureSection />

      <Footer />
    </div>
  );
}