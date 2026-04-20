import { motion } from 'framer-motion';
import { Users, Award, Library, ShieldCheck, Heart, Building, Scale } from 'lucide-react';
import PageContainer from './PageContainer';

export default function FinalPage() {
  return (
    <PageContainer>
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: '45% 55%', 
        gap: '40px', 
        alignItems: 'center',
        height: '100%'
      }}>
        
        {/* 左侧：致谢 + 项目核心总结 动效统一 */}
        <motion.div 
          initial={{ opacity: 0, x: -40 }} 
          animate={{ opacity: 1, x: 0 }} 
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          {/* 主标题 */}
          <h2 style={{ 
            fontSize: '3.8rem', 
            fontWeight: 800, 
            marginBottom: '16px',
            background: 'linear-gradient(135deg, #f8fafc, #38bdf8)', 
            WebkitBackgroundClip: 'text', 
            WebkitTextFillColor: 'transparent' 
          }}>
            致谢
          </h2>
          <p style={{ 
            fontSize: '1.4rem', 
            color: '#94a3b8', 
            marginBottom: '40px' 
          }}>
            私密影像维权智能辅助平台 · 结语
          </p>

          {/* 核心价值卡片 */}
          <div style={{ 
            padding: '32px', 
            background: 'rgba(15,23,42,0.7)', 
            borderRadius: '20px', 
            border: '1px solid rgba(56,189,248,0.15)'
          }}>
            <h4 style={{ 
              color: '#f8fafc', 
              marginBottom: '20px', 
              display: 'flex', 
              alignItems: 'center', 
              gap: '10px',
              fontSize: '1.2rem'
            }}>
              <Heart size={20} color="#38bdf8" /> 项目核心优势
            </h4>
            <ul style={{ 
              color: '#94a3b8', 
              fontSize: '1rem', 
              lineHeight: '2.2', 
              padding: 0,
              margin: 0,
              listStyle: 'none'
            }}>
              <li style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <Scale size={16} color="#38bdf8"/> <b>跨学科融合</b>：法学研究 × 技术开发 × 社会服务
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <Library size={16} color="#a78bfa"/> <b>学术支撑</b>：顶尖法学成果赋能方案专业性
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <ShieldCheck size={16} color="#34d399"/> <b>实务落地</b>：一线律师+警务资源保障实用性
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <Building size={16} color="#fbbf24"/> <b>社会价值</b>：公益服务，守护弱势群体权益
              </li>
            </ul>
          </div>

          {/* 答辩收尾文字 */}
          <p style={{
            color: '#64748b',
            fontSize: '0.95rem',
            marginTop: '30px',
            textAlign: 'center'
          }}>
            敬请各位老师批评指正
          </p>
        </motion.div>

        {/* 右侧：专家团队 + 资源背书 */}
        <motion.div 
          initial={{ opacity: 0, x: 40 }} 
          animate={{ opacity: 1, x: 0 }} 
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}
        >
          {/* 板块标题 */}
          <div style={{ 
            color: '#38bdf8', 
            fontSize: '1rem', 
            letterSpacing: '1px',
            textTransform: 'uppercase'
          }}>
            专家指导 · 团队资源
          </div>
          
          {/* 余云霞律师 核心卡片 高级质感 */}
          <div style={{ 
            background: 'linear-gradient(135deg, rgba(30,41,59,0.9), rgba(15,23,42,1))', 
            padding: '40px', 
            borderRadius: '24px', 
            border: '1px solid rgba(56,189,248,0.2)',
            position: 'relative'
          }}>
            {/* 律师基础信息 */}
            <div style={{ marginBottom: '24px' }}>
              <h3 style={{ 
                fontSize: '2rem', 
                margin: 0, 
                color: '#fff',
                display: 'flex',
                alignItems: 'center',
                gap: '12px'
              }}>
                余云霞
                <span style={{ 
                  fontSize: '1rem', 
                  color: '#38bdf8', 
                  fontWeight: 400,
                  background: 'rgba(56,189,248,0.1)',
                  padding: '4px 12px',
                  borderRadius: '12px'
                }}>
                  指导律师
                </span>
              </h3>
              <p style={{ color: '#94a3b8', fontSize: '1rem', margin: '8px 0 0 0' }}>
                湖北武珞律师事务所 | 专职律师
              </p>
            </div>

            {/* 核心资质 精简亮点 */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '16px' }}>
              <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                <Award size={20} color="#fbbf24" style={{ marginTop: '4px' }} />
                <div>
                  <div style={{ color: '#e2e8f0', fontWeight: 600 }}>学术背景</div>
                  <div style={{ color: '#64748b', fontSize: '0.9rem', lineHeight: 1.5 }}>
                    刑法学硕士 | 法学/文学双学士<br/>
                    CSSCI核心期刊发表，《新华文摘》封面转载
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                <ShieldCheck size={20} color="#34d399" style={{ marginTop: '4px' }} />
                <div>
                  <div style={{ color: '#e2e8f0', fontWeight: 600 }}>实务与社会服务</div>
                  <div style={{ color: '#64748b', fontSize: '0.9rem', lineHeight: 1.5 }}>
                    昙华林基层立法联系点法律顾问 | 中南路派出所值班律师<br/>
                    擅长：刑事辩护、民商事争议解决
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 项目团队卡片 */}
          <div style={{ 
            background: 'rgba(255,255,255,0.02)', 
            padding: '28px 32px', 
            borderRadius: '20px', 
            border: '1px solid rgba(255,255,255,0.05)',
            display: 'flex',
            alignItems: 'center',
            gap: '20px'
          }}>
            <div style={{ 
              background: 'rgba(56,189,248,0.1)', 
              padding: '14px', 
              borderRadius: '12px',
              width: 'fit-content'
            }}>
              <Users color="#38bdf8" size={24}/>
            </div>
            <div>
              <div style={{ color: '#f8fafc', fontSize: '1.1rem', fontWeight: 600, marginBottom: '4px' }}>
                中南民族大学 项目组
              </div>
              <div style={{ color: '#64748b', fontSize: '0.9rem' }}>
                法学、计算机、社会学跨学科团队<br/>
                产学研一体化落地实践
              </div>
            </div>
          </div>
        </motion.div>

      </div>
    </PageContainer>
  );
}