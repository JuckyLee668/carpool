import { Car, Github, Twitter, Instagram } from 'lucide-react';

export default function Footer() {
  return (
    <footer data-cmp="Footer" className="bg-card border-t border-border mt-auto">
      <div className="max-w-app px-4 md:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center space-x-2 mb-4">
              <div className="bg-primary text-primary-foreground p-1.5 rounded-lg">
                <Car size={20} strokeWidth={2.5} />
              </div>
              <span className="text-lg font-bold">GoTogether</span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              连接人与车的智能出行平台。我们致力于让每一次出行都更加环保、经济和有趣。
            </p>
          </div>

          <div>
            <h4 className="font-bold text-foreground mb-4">平台</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-primary transition-colors">关于我们</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">如何使用</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">信任与安全</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">新闻中心</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-foreground mb-4">支持</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-primary transition-colors">帮助中心</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">联系我们</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">隐私政策</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">服务条款</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-foreground mb-4">关注我们</h4>
            <div className="flex space-x-4 text-muted-foreground">
              <a href="#" className="hover:text-primary transition-colors"><Github size={20} /></a>
              <a href="#" className="hover:text-primary transition-colors"><Twitter size={20} /></a>
              <a href="#" className="hover:text-primary transition-colors"><Instagram size={20} /></a>
            </div>
          </div>
        </div>
        <div className="border-t border-border mt-12 pt-8 text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} GoTogether Inc. 保留所有权利
        </div>
      </div>
    </footer>
  );
}