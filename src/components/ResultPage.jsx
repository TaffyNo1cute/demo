import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Trophy, Database, BookOpen, Smartphone, X } from 'lucide-react';
import PageContainer from './PageContainer';

export default function ResultPage() {
  const [selectedId, setSelectedId] = useState(null);

  const cards = [
    {
      id: "paper",
      icon: <Trophy size={32} color="#38bdf8" />,
      title: "论文成果",
      subtitle: "2.3万字核心科研论著",
      tag: "理论重构",
      color: "linear-gradient(135deg, rgba(15,23,42,0.9), rgba(12,74,110,0.4))",
      details: "本论文突破单一法益学说，提出“规范性名誉”与“性隐私权”同时受损的双重视角。明确指出该类行为的刑事可罚性，根源于捍卫个体在数字时代“拒绝被客体化”的法治底线。该文已入选中国人民大学第四届社科法学书评大赛获奖名单。"
    },
    {
      id: "database",
      icon: <Database size={32} color="#f43f5e" />,
      title: "案例库与分析",
      subtitle: "深度剖析 182 份裁判文书",
      tag: "实证量化",
      color: "linear-gradient(135deg, rgba(15,23,42,0.9), rgba(136,19,55,0.4))",
      details: "我们搜集并筛选了 182 例涉未经同意传播私密图像的案件文书。实证分析揭示：近 39% 的案件仅作为一般民事纠纷处理；行政处罚威慑极低（最高仅10日拘留）；刑事案件中罪名适用碎片化且错位，甚至被错误定性为传播淫秽物品罪。这以翔实的数据证实了当前规制体系的结构性缺陷。"
    },
    {
      id: "practice",
      icon: <BookOpen size={32} color="#a78bfa" />,
      title: "社会实践",
      subtitle: "防范前置的普法与知识开源",
      tag: "社会预防",
      color: "linear-gradient(135deg, rgba(15,23,42,0.9), rgba(88,28,135,0.4))",
      details: "我们坚持将研究成果向社会预防转化。项目组已深入多所中学开展普法宣传讲座，为未成年人建立“数字同意”的法治边界；同时，自主编纂《未成年人隐私保护手册》并定向捐赠至图书馆，为公众提供反击荡妇羞辱和固定证据的标准化维权标尺。"
    },
    {
      id: "intervention",
      icon: <Smartphone size={32} color="#34d399" />,
      title: "干预落地",
      subtitle: "律师团队协作与微信小程序",
      tag: "救济闭环",
      color: "linear-gradient(135deg, rgba(15,23,42,0.9), rgba(6,78,59,0.4))",
      details: "为解决受害者面临的“求助无门”与“隐私顾虑”，我们正全力开发「密语助手」匿名法律智能体微信小程序。同时，项目与湖北武珞律师事务所余云霞专职律师团队展开深度合作，打通法律援助与取证渠道，确保智能体的指引符合真实的司法一线标准，提供切实可行的干预与救济方案。"
    }
  ];

  return (
    <PageContainer>
      <div style={{ marginBottom: '40px' }}>
        <div style={{ color: '#a78bfa', fontSize: '1.1rem', fontWeight: 600, marginBottom: '12px', letterSpacing: '2px' }}>PART 02. ACHIEVEMENTS</div>
        <h2 style={{ fontSize: '3rem', margin: 0, fontWeight: 800 }}>现有成果：扎实的多维产出</h2>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '30px' }}>
        {cards.map(card => (
          <motion.div
            key={card.id}
            layoutId={card.id}
            onClick={() => setSelectedId(card.id)}
            whileHover={{ scale: 1.02, y: -4 }}
            style={{ background: card.color, borderRadius: '24px', padding: '30px 40px', cursor: 'pointer', border: '1px solid rgba(255,255,255,0.1)', display: 'flex', flexDirection: 'column', gap: '15px' }}
          >
            <motion.div layoutId={`icon-${card.id}`} style={{ marginBottom: '10px' }}>{card.icon}</motion.div>
            <motion.h3 layoutId={`title-${card.id}`} style={{ fontSize: '1.8rem', margin: 0, color: '#f8fafc' }}>{card.title}</motion.h3>
            <motion.p layoutId={`sub-${card.id}`} style={{ color: '#94a3b8', margin: 0, fontSize: '1rem' }}>{card.subtitle}</motion.p>
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {selectedId && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSelectedId(null)} style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.85)', zIndex: 40, backdropFilter: 'blur(10px)' }} />
            <div style={{ position: 'fixed', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 50, pointerEvents: 'none' }}>
              <motion.div layoutId={selectedId} style={{ width: '850px', maxWidth: '90%', background: cards.find(c => c.id === selectedId).color, borderRadius: '32px', padding: '60px', border: '1px solid rgba(255,255,255,0.2)', pointerEvents: 'auto', position: 'relative', boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)' }}>
                <button onClick={() => setSelectedId(null)} style={{ position: 'absolute', top: '30px', right: '30px', background: 'rgba(255,255,255,0.1)', border: 'none', color: '#f8fafc', cursor: 'pointer', padding: '8px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'all 0.2s' }}>
                  <X size={24} />
                </button>
                <motion.div layoutId={`icon-${selectedId}`} style={{ marginBottom: '20px' }}>{cards.find(c => c.id === selectedId).icon}</motion.div>
                <motion.h3 layoutId={`title-${selectedId}`} style={{ fontSize: '2.5rem', margin: '0 0 10px 0', color: '#ffffff' }}>{cards.find(c => c.id === selectedId).title}</motion.h3>
                <motion.p layoutId={`sub-${selectedId}`} style={{ color: '#cbd5e1', fontSize: '1.2rem', marginBottom: '30px' }}>{cards.find(c => c.id === selectedId).subtitle}</motion.p>
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} style={{ color: '#e2e8f0', fontSize: '1.1rem', lineHeight: 1.8, background: 'rgba(0,0,0,0.4)', padding: '30px', borderRadius: '16px' }}>
                  {cards.find(c => c.id === selectedId).details}
                </motion.div>
                <motion.span layoutId={`tag-${selectedId}`} style={{ display: 'inline-block', background: 'rgba(255,255,255,0.1)', padding: '8px 16px', borderRadius: '8px', fontSize: '0.9rem', marginTop: '30px' }}>{cards.find(c => c.id === selectedId).tag}</motion.span>
              </motion.div>
            </div>
          </>
        )}
      </AnimatePresence>
    </PageContainer>
  );
}