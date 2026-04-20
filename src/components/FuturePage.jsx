import { motion } from 'framer-motion'
import { Target, Rocket, Award, Calendar, FileText, ClipboardList } from 'lucide-react';
import PageContainer from './PageContainer';

export default function FuturePage() {
  const milestones = [
    {
      title: "理论深耕",
      time: "学术影响力转化",
      desc: "基于2.3万字获奖论文，进一步修缮并投递法学核心期刊，深化“双重法益”理论研究 。",
      icon: <Award color="#38bdf8" />,
      delay: 0.1
    },
    {
      title: "实证调研",
      time: "2026年 1 - 6 月",
      desc: "在现有200+ 份案例分析基础上 ，开展大规模深度访谈与多维数据扩充，完成全流程实证调研报告。",
      icon: <Target color="#f43f5e" />,
      delay: 0.2
    },
    {
      title: "系统开发",
      time: "2026年 7 - 10 月",
      desc: "完成「密语助手」智能体后端算法微调与微信小程序端全功能开发，打通匿名救济技术链路。",
      icon: <Rocket color="#34d399" />,
      delay: 0.3
    },
    {
      title: "试点落地",
      time: "2026年 11 - 12 月",
      desc: "在武汉及周边区域开展试点推广，总结实务经验，验证“技术+法律”的匿名援助模式可行性。",
      icon: <ClipboardList color="#fbbf24" />,
      delay: 0.4
    },
    {
      title: "决策参考",
      time: "政策建议报告",
      desc: "整合研究成果，形成 1 份针对网络空间涉性隐私权保护的政策建议报告，递交相关司法机关，助力数字法治建设。",
      icon: <FileText color="#a78bfa" />,
      delay: 0.5
    }
  ];

  return (
    <PageContainer>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ textAlign: 'center' }}>
        <div style={{ marginBottom: '50px' }}>
          <div style={{ color: '#38bdf8', fontSize: '1rem', fontWeight: 600, marginBottom: '12px', letterSpacing: '2px' }}>PART 04. FUTURE PLAN</div>
          <h2 style={{ fontSize: '3rem', margin: 0, fontWeight: 800 }}>后续规划与预期目标</h2>
          <div style={{ width: '80px', height: '4px', background: 'linear-gradient(90deg, #38bdf8, #818cf8)', margin: '15px auto', borderRadius: '2px' }} />
        </div>

        {/* 5列布局 */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '16px', textAlign: 'left' }}>
          {milestones.map((m, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: m.delay }}
              whileHover={{ y: -8, border: '1px solid rgba(56,189,248,0.3)', background: 'rgba(30,41,59,0.5)' }}
              style={{ 
                background: 'rgba(15,23,42,0.6)', 
                padding: '30px 20px', 
                borderRadius: '24px', 
                border: '1px solid rgba(255,255,255,0.05)',
                position: 'relative',
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column',
                height: '420px', // 固定高度确保对齐
                transition: 'all 0.3s ease'
              }}
            >
              <div style={{ marginBottom: '16px', background: 'rgba(255,255,255,0.03)', padding: '10px', borderRadius: '12px', display: 'inline-block', width: 'fit-content' }}>
                {m.icon}
              </div>
              
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#94a3b8', fontSize: '0.75rem', marginBottom: '8px' }}>
                <Calendar size={12} /> {m.time}
              </div>
              
              <h3 style={{ fontSize: '1.2rem', marginBottom: '12px', color: '#f8fafc', fontWeight: 700, lineHeight: 1.3 }}>{m.title}</h3>
              <p style={{ fontSize: '0.88rem', color: '#64748b', lineHeight: 1.6, margin: 0, position: 'relative', zIndex: 1 }}>{m.desc}</p>
              
              {/* 背景装饰序号 */}
              <div style={{ position: 'absolute', right: '10px', top: '10px', fontSize: '3.5rem', fontWeight: 900, color: 'rgba(255,255,255,0.02)', zIndex: 0, pointerEvents: 'none' }}>
                {i + 1}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0 }} 
          animate={{ opacity: 1 }} 
          transition={{ delay: 1 }}
          style={{ marginTop: '50px', padding: '20px' }}
        >
          <p style={{ fontSize: '1.3rem', fontStyle: 'italic', color: '#475569', letterSpacing: '2px', fontWeight: 300 }}>
            “ 法律不应在数字时代的阴暗角落缺席 ”
          </p>
        </motion.div>
      </motion.div>
    </PageContainer>
  );
}