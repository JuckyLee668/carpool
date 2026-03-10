import { ShieldCheck, Coins, Smile, Leaf } from 'lucide-react';

export default function FeatureSection() {
  const features = [
    {
      icon: <Coins className="w-8 h-8 text-primary" />,
      title: "经济实惠",
      desc: "与他人分摊出行成本，无论是长途还是短途，都能为您节省开支。"
    },
    {
      icon: <ShieldCheck className="w-8 h-8 text-primary" />,
      title: "安全可靠",
      desc: "实名认证用户，完善的评价体系，让您的每一次出行都安心无忧。"
    },
    {
      icon: <Leaf className="w-8 h-8 text-primary" />,
      title: "绿色环保",
      desc: "提高车辆利用率，减少碳排放，为保护地球环境贡献一份力量。"
    }
  ];

  return (
    <section data-cmp="FeatureSection" className="py-16 md:py-24 bg-card">
      <div className="max-w-app px-4 md:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl font-bold text-foreground mb-4">为什么选择 GoTogether？</h2>
          <p className="text-muted-foreground">我们不仅是一个拼车平台，更是一个互助友爱的出行社区。</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {features.map((feature, idx) => (
            <div key={idx} className="flex flex-col items-center text-center p-6 rounded-2xl hover:bg-secondary/50 transition-colors">
              <div className="bg-primary/10 p-4 rounded-full mb-6">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3">{feature.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}