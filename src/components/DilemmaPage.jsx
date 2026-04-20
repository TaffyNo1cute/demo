import { motion } from 'framer-motion';
import { Landmark, FileWarning } from 'lucide-react';
import PageContainer from './PageContainer';

export default function DilemmaPage() {
  const item = { hidden: { opacity: 0, scale: 0.95 }, show: { opacity: 1, scale: 1 } };

  return (
    <PageContainer>
      <motion.div initial="hidden" animate="show" exit={{ opacity: 0, x: -50 }} transition={{ staggerChildren: 0.1 }}>
        <div style={{ marginBottom: '40px' }}>
          <div style={{ color: '#38bdf8', fontSize: '1.1rem', fontWeight: 600, marginBottom: '12px', letterSpacing: '2px' }}>PART 01. DILEMMA</div>
          <h2 style={{ fontSize: '3rem', margin: 0, fontWeight: 800 }}>规制困境：政策导向与实务错位的断裂</h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px' }}>
          <motion.div variants={item} style={{ background: 'linear-gradient(145deg, rgba(15,23,42,0.8) 0%, rgba(30,58,138,0.3) 100%)', borderRadius: '24px', padding: '40px', border: '1px solid rgba(56,189,248,0.2)' }}>
             <h3 style={{ fontSize: '1.5rem', color: '#38bdf8', margin: '0 0 24px 0', display: 'flex', alignItems: 'center', gap: '10px' }}><Landmark /> 宏观定调：司法收紧与严惩信号</h3>
             <div style={{ marginBottom: '30px' }}>
                <div style={{ fontWeight: 'bold', color: '#f8fafc', marginBottom: '8px', fontSize: '1.1rem' }}>两高一部《依法惩治网络暴力违法犯罪的指导意见》</div>
                <p style={{ color: '#94a3b8', fontSize: '0.95rem', lineHeight: 1.6, margin: 0 }}>
                  明确在信息网络上采取披露隐私等方式公然侮辱他人，情节严重的，<span style={{ color: '#7dd3fc', fontWeight: 'bold' }}>以侮辱罪定罪处罚</span>。
                </p>
             </div>
             <div>
                <div style={{ fontWeight: 'bold', color: '#f8fafc', marginBottom: '8px', fontSize: '1.1rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span style={{ background: '#ef4444', color: 'white', padding: '2px 6px', borderRadius: '4px', fontSize: '0.8rem' }}>最新</span> 2026年3月 最高法典型案例发布
                </div>
                <p style={{ color: '#94a3b8', fontSize: '0.95rem', lineHeight: 1.6, margin: 0 }}>
                  最高法“吕某某侮辱案”典型案例，明确将“散布他人裸照等私密信息”的行为判定为侮辱罪，为“色情报复”划定了最新的司法定罪红线。
                </p>
             </div>
          </motion.div>

          <motion.div variants={item} style={{ background: 'rgba(15,23,42,0.4)', borderRadius: '24px', padding: '40px', border: '1px dashed rgba(239,68,68,0.3)' }}>
             <h3 style={{ fontSize: '1.5rem', color: '#fca5a5', margin: '0 0 24px 0', display: 'flex', alignItems: 'center', gap: '10px' }}><FileWarning /> 基层实务：功能失调与结构性缺陷</h3>
             <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
               <div>
                  <h4 style={{ color: '#f8fafc', fontSize: '1.1rem', margin: '0 0 6px 0' }}>01. 行政处罚畸轻的无力感</h4>
                  <p style={{ color: '#94a3b8', fontSize: '0.95rem', lineHeight: 1.6, margin: 0 }}>
                    依据《治安管理处罚法》，即便造成严重精神损害，此类行为最高仅处十日拘留及五百元罚款，威慑力严重不足。
                  </p>
               </div>
               <div>
                  <h4 style={{ color: '#f8fafc', fontSize: '1.1rem', margin: '0 0 6px 0' }}>02. 罪名适用错位与官方二次羞辱</h4>
                  <p style={{ color: '#94a3b8', fontSize: '0.95rem', lineHeight: 1.6, margin: 0 }}>
                    部分案件被定性为“传播淫秽物品罪”，这无异于将被害人的私密影像评价为淫秽物品，造成官方层面的“荡妇羞辱”与二次伤害。
                  </p>
               </div>
               <div>
                  <h4 style={{ color: '#f8fafc', fontSize: '1.1rem', margin: '0 0 6px 0' }}>03. 刑事定性碎片化与自诉困境</h4>
                  <p style={{ color: '#94a3b8', fontSize: '0.95rem', lineHeight: 1.6, margin: 0 }}>
                    受制于取证难和自诉门槛，大量严重案件最终被降格为普通的名誉权或隐私权纠纷，无法准确惩治对性隐私权的核心侵害。
                  </p>
               </div>
             </div>
          </motion.div>
        </div>
      </motion.div>
    </PageContainer>
  );
}