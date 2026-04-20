import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';
import PageContainer from './PageContainer';

export default function VictimPage() {
  const item = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } };

  return (
    <PageContainer>
      <motion.div initial="hidden" animate="show" exit={{ opacity: 0, x: -50 }} transition={{ staggerChildren: 0.1 }}>
        <motion.div variants={item} style={{ marginBottom: '50px' }}>
          <div style={{ color: '#ef4444', fontSize: '1.1rem', fontWeight: 600, marginBottom: '12px', letterSpacing: '2px' }}>PART 01. THE PLIGHT</div>
          <h2 style={{ fontSize: '3rem', margin: 0, fontWeight: 800 }}>被忽视的隐痛与绝境</h2>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '50px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
            <motion.div variants={item} style={{ background: 'rgba(30,41,59,0.4)', padding: '30px 40px', borderRadius: '20px', borderLeft: '4px solid #ef4444', position: 'relative' }}>
              <Quote size={40} color="rgba(239,68,68,0.2)" style={{ position: 'absolute', top: 20, left: 20 }} />
              <p style={{ fontSize: '1.1rem', color: '#e2e8f0', lineHeight: 1.8, margin: '0 0 16px 0', position: 'relative', zIndex: 2 }}>
                “我就像被扒光了扔在大街上。警察受理了，但是跟我说，他发完就撤回了，很难界定算多严重的传播... <span style={{ color: '#fca5a5', fontWeight: 'bold' }}>报了警还是没用！为了让他删照片，我甚至拿起了刀...</span>”
              </p>
              <div style={{ color: '#64748b', fontSize: '0.9rem', textAlign: 'right' }}>— 摘自实证调研：受访者A（女，26岁）</div>
            </motion.div>

            <motion.div variants={item} style={{ background: 'rgba(30,41,59,0.4)', padding: '30px 40px', borderRadius: '20px', borderLeft: '4px solid #f59e0b', position: 'relative' }}>
              <p style={{ fontSize: '1.1rem', color: '#e2e8f0', lineHeight: 1.8, margin: '0 0 16px 0' }}>
                “报警后，他们觉得没造成跳楼自杀等重大损失，可能只能算民事。还提醒我，<span style={{ borderBottom: '1px solid #94a3b8' }}>不要在社交媒体发自己的照片，发了就得承担后果。</span>”
              </p>
              <div style={{ color: '#64748b', fontSize: '0.9rem', textAlign: 'right' }}>— 摘自实证调研：受访者B（女，21岁）</div>
            </motion.div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: '40px' }}>
            {[
              { title: "社会性死亡与精神强制", desc: "网络传播的不可逆性导致受害者陷入极度恐惧。当事人面对庞大的社会信息系统，处于完全无法反抗的心理强制状态。" },
              { title: "公权力救济的严重缺位", desc: "基层执法常以“未造成严重后果”或“属普通民事纠纷”为由拒绝刑事立案，导致受害者维权无门。" },
              { title: "执法语境下的荡妇羞辱", desc: "受害者往往面临环境与执法者带来的“受害者有罪论”，阻碍正当维权路径，倒逼受害者采取极端私力救济。" }
            ].map((pt, i) => (
              <motion.div key={i} variants={item}>
                <h3 style={{ fontSize: '1.4rem', color: '#f8fafc', margin: '0 0 10px 0', display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <span style={{ width: '8px', height: '8px', background: '#38bdf8', borderRadius: '50%' }}></span> {pt.title}
                </h3>
                <p style={{ color: '#94a3b8', margin: 0, lineHeight: 1.6, paddingLeft: '18px', fontSize: '1rem' }}>{pt.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </PageContainer>
  );
}