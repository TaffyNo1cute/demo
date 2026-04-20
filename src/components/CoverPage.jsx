import { motion } from 'framer-motion';
import PageContainer from './PageContainer';

export default function CoverPage() {
  return (
    <PageContainer>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95 }} transition={{ duration: 0.8 }} style={{ textAlign: 'center' }}>
        <h1 style={{ fontSize: '4.5rem', fontWeight: 800, margin: '0 0 20px 0', lineHeight: 1.2, background: 'linear-gradient(to bottom, #ffffff, #94a3b8)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', letterSpacing: '2px' }}>
          网络空间涉性隐私权的<br/>法律保护实证研究
        </h1>
        <p style={{ fontSize: '1.8rem', color: '#64748b', fontWeight: 300, maxWidth: '800px', margin: '0 auto', letterSpacing: '4px' }}>
          数字化救济与社会学实证探索
        </p>
        
        <div style={{ marginTop: '100px', display: 'inline-block', textAlign: 'center', background: 'rgba(255,255,255,0.02)', padding: '30px 70px', borderRadius: '24px', border: '1px solid rgba(255,255,255,0.05)' }}>
          <div style={{ color: '#94a3b8', fontSize: '1.2rem', letterSpacing: '4px', marginBottom: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '20px' }}>
            <span style={{ color: '#475569', fontSize: '0.9rem' }}>负责人</span> 朱科旭 / 李浩彬 / 许悦然
          </div>
          <div style={{ color: '#94a3b8', fontSize: '1.2rem', letterSpacing: '4px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '20px' }}>
            <span style={{ color: 'transparent', fontSize: '0.9rem' }}>负责人</span> 吕柯蓉 / 何佳悦 / 马嘉仪
          </div>
        </div>
      </motion.div>
    </PageContainer>
  );
}