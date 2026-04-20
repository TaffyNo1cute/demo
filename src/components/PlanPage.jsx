import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Database, Gavel, Wrench, Users, MessageSquare, 
  ShieldCheck, ChevronDown, Lock, FileCheck, Scale, X,
  BookOpen, FileText, PhoneCall, MessageCircle, Calendar
} from 'lucide-react';
import PageContainer from './PageContainer';

export default function PlanPage() {
  const [activeTab, setActiveTab] = useState('agent');
  const [isScrolled, setIsScrolled] = useState(false);

  // 左侧知识库配置
  const libraries = [
    { 
      id: 'norm', 
      icon: <Gavel size={28} />, 
      title: "规范体系库", 
      desc: "《民法典》《个人信息保护法》+武汉本地司法实务指引", 
      color: "#38bdf8",
      position: "top-left"
    },
    { 
      id: 'case', 
      icon: <Database size={28} />, 
      title: "案例实证库", 
      desc: "190+（含182份新增）裁判文书结构化标签，解决同案不同判", 
      color: "#f43f5e",
      position: "top-right" 
    },
    { 
      id: 'tool', 
      icon: <Wrench size={28} />, 
      title: "维权工具库", 
      desc: "72小时应急止损指引、固证合规模板", 
      color: "#fbbf24",
      position: "bottom-left" 
    },
    { 
      id: 'res', 
      icon: <Users size={28} />, 
      title: "本地资源库", 
      desc: "对接武汉派出所、公证处、妇联及余云霞律师团队", 
      color: "#a78bfa",
      position: "bottom-right" 
    }
  ];

  const progressItems = ['收集知识库', '训练智能体', '小程序内置', '法律援助'];

  return (
    <PageContainer>
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        style={{ height: '100%', display: 'flex', flexDirection: 'column' }}
      >
        {/* 顶部标题 + 发光进度条 */}
        <div style={{ marginBottom: '50px', width: '100%' }}>
          <div style={{ textAlign: 'center', marginBottom: '24px' }}>
            <div style={{ 
              color: '#38bdf8', 
              fontSize: '1.1rem', 
              fontWeight: 600, 
              marginBottom: '8px', 
              letterSpacing: '2px' 
            }}>PART 03. PROJECT LANDING</div>
            <h2 style={{ 
              fontSize: '3.2rem', 
              margin: '0', 
              fontWeight: 800, 
              background: 'linear-gradient(135deg, #38bdf8, #a78bfa)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent'
            }}>落地项目</h2>
          </div>

          <div style={{ 
            width: '80%', 
            margin: '0 auto',
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'space-between',
            position: 'relative'
          }}>
            <motion.div 
              initial={{ width: '0' }}
              animate={{ width: 'calc(75% - 40px)' }}
              transition={{ duration: 1.5, delay: 0.3, ease: "easeInOut" }}
              style={{
                position: 'absolute',
                top: '50%',
                left: '20px',
                height: '3px',
                background: 'linear-gradient(90deg, #38bdf8, #a78bfa)',
                borderRadius: '3px',
                zIndex: 1
              }}
            />
            <div style={{
              position: 'absolute',
              top: '50%',
              left: '0',
              width: '100%',
              height: '3px',
              background: 'rgba(30, 41, 59, 0.5)',
              borderRadius: '3px',
              zIndex: 0
            }}/>

            {progressItems.map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 10 }}
                animate={{ 
                  opacity: 1, 
                  y: 0,
                  scale: i === 2 ? [1, 1.1, 1] : 1
                }}
                transition={{ 
                  duration: 0.4, 
                  delay: 0.2 + i * 0.3,
                  repeat: i === 2 ? Infinity : 0,
                  repeatType: "reverse",
                  repeatDelay: 1
                }}
                style={{ 
                  display: 'flex', 
                  flexDirection: 'column', 
                  alignItems: 'center', 
                  gap: '8px',
                  position: 'relative',
                  zIndex: 2
                }}
              >
                <motion.div 
                  style={{
                    width: '16px',
                    height: '16px',
                    borderRadius: '50%',
                    background: i < 3 ? '#38bdf8' : 'rgba(30, 41, 59, 0.8)',
                    boxShadow: i === 2 ? '0 0 15px rgba(56, 189, 248, 0.6)' : 'none',
                    border: i < 3 ? '2px solid #05080f' : '2px solid rgba(30, 41, 59, 0.8)'
                  }}
                />
                <span style={{ 
                  color: i < 3 ? '#f8fafc' : '#64748b', 
                  fontSize: '1rem', 
                  fontWeight: i === 2 ? 700 : 400,
                  whiteSpace: 'nowrap'
                }}>{item}</span>
              </motion.div>
            ))}
          </div>
        </div>

        {/* 主体布局：左侧训练舱 + 右侧手机 */}
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: '45% 55%', 
          gap: '40px', 
          flex: 1,
          alignItems: 'center'
        }}>
          {/* 左侧：AI智能体训练舱 */}
          <div style={{ 
            height: '500px', 
            position: 'relative',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <motion.div 
              style={{
                width: '180px',
                height: '180px',
                borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(56, 189, 248, 0.2) 0%, rgba(12, 74, 110, 0.1) 70%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                position: 'relative',
                zIndex: 2
              }}
              animate={{ 
                boxShadow: [
                  '0 0 20px rgba(56, 189, 248, 0.3)',
                  '0 0 40px rgba(56, 189, 248, 0.5)',
                  '0 0 20px rgba(56, 189, 248, 0.3)'
                ]
              }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            >
              <div style={{
                width: '140px',
                height: '140px',
                borderRadius: '50%',
                background: 'rgba(5, 8, 15, 0.8)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                border: '1px solid rgba(56, 189, 248, 0.3)'
              }}>
                <ShieldCheck size={32} color="#38bdf8" />
                <span style={{ 
                  color: '#f8fafc', 
                  fontSize: '1.1rem', 
                  fontWeight: 700 
                }}>核心Agent</span>
                <span style={{ 
                  color: '#94a3b8', 
                  fontSize: '0.8rem' 
                }}>训练就绪</span>
              </div>
            </motion.div>

            {libraries.map((lib) => {
              const positionStyles = {
                'top-left': { top: '0', left: '0' },
                'top-right': { top: '0', right: '0' },
                'bottom-left': { bottom: '0', left: '0' },
                'bottom-right': { bottom: '0', right: '0' }
              };

              return (
                <motion.div
                  key={lib.id}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.5 + libraries.indexOf(lib) * 0.2 }}
                  style={{
                    ...positionStyles[lib.position],
                    position: 'absolute',
                    width: '180px',
                    padding: '20px',
                    background: 'linear-gradient(135deg, rgba(15,23,42,0.9), rgba(30,41,59,0.6))',
                    borderRadius: '16px',
                    border: `1px solid ${lib.color}30`,
                    boxShadow: '0 8px 20px rgba(0,0,0,0.3)',
                    zIndex: 1
                  }}
                  whileHover={{ 
                    scale: 1.05, 
                    boxShadow: `0 10px 25px ${lib.color}20`,
                    borderColor: lib.color
                  }}
                >
                  <div style={{ color: lib.color, marginBottom: '12px' }}>{lib.icon}</div>
                  <h4 style={{ 
                    color: '#f8fafc', 
                    fontSize: '1rem', 
                    fontWeight: 700, 
                    margin: '0 0 8px 0' 
                  }}>{lib.title}</h4>
                  <p style={{ 
                    color: '#94a3b8', 
                    fontSize: '0.8rem', 
                    lineHeight: '1.4', 
                    margin: '0' 
                  }}>{lib.desc}</p>
                </motion.div>
              );
            })}

            {libraries.map((lib, i) => (
              <motion.div
                key={`particle-${lib.id}`}
                initial={{ 
                  x: lib.position.includes('left') ? '90px' : '-90px',
                  y: lib.position.includes('top') ? '90px' : '-90px',
                  opacity: 0
                }}
                animate={{ 
                  x: '0',
                  y: '0',
                  opacity: [0, 0.8, 0],
                }}
                transition={{ 
                  duration: 3, 
                  repeat: Infinity, 
                  delay: i * 0.5,
                  ease: "easeInOut" 
                }}
                style={{
                  position: 'absolute',
                  width: '8px',
                  height: '8px',
                  borderRadius: '50%',
                  background: lib.color,
                  filter: 'blur(2px)',
                  zIndex: 0
                }}
              />
            ))}
          </div>

          {/* 右侧：修复布局后的手机UI */}
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
            <div 
              style={{
                width: '320px',
                height: '660px',
                background: '#000',
                borderRadius: '50px',
                border: '12px solid #1a1a1a',
                boxShadow: '0 30px 60px rgba(0,0,0,0.8)',
                position: 'relative',
                overflow: 'hidden',
                boxSizing: 'border-box'
              }}
            >
              {/* iPhone 灵动岛 */}
              <div style={{
                position: 'absolute',
                top: '12px',
                left: '50%',
                transform: 'translateX(-50%)',
                width: '100px',
                height: '28px',
                background: '#000',
                borderRadius: '14px',
                zIndex: 20
              }}>
                <div style={{
                  width: '60px',
                  height: '5px',
                  background: '#1a1a1a',
                  borderRadius: '3px',
                  position: 'absolute',
                  top: '50%',
                  left: '50%',
                  transform: 'translate(-50%, -50%)'
                }}></div>
              </div>

              {/* 核心修复：手机屏幕内边距 + 高度适配 */}
              <div 
                style={{
                  width: '100%',
                  height: '100%',
                  background: '#05080f',
                  borderRadius: '38px',
                  overflow: 'hidden',
                  position: 'relative',
                  paddingTop: '30px',
                  paddingBottom: '0',
                  boxSizing: 'border-box'
                }}
                onClick={() => setIsScrolled(true)}
              >
                <AnimatePresence mode="wait">
                  {/* 修复：开屏页完整显示 */}
                  {!isScrolled ? (
  <motion.div
    key="splash"
    initial={{ opacity: 1 }}
    exit={{ opacity: 0, y: -50 }}
    transition={{ duration: 0.4 }}
    style={{
      height: '100%',
      width: '100%',
      padding: '0 16px',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      // 核心修复：整体往下挪！增加顶部内边距，解决拥挤
      paddingTop: '60px',
      textAlign: 'center',
      boxSizing: 'border-box'
    }}
  >
    <div style={{ marginBottom: '30px' }}>
      <h3 style={{ 
        color: '#f8fafc', 
        fontSize: '1.8rem', 
        fontWeight: 800, 
        margin: '0' 
      }}>密语助手</h3>
    </div>

    <h2 style={{ 
      fontSize: '1.4rem', 
      fontWeight: 700, 
      lineHeight: '1.4',
      marginBottom: '12px',
      background: 'linear-gradient(135deg, #38bdf8, #a78bfa)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent'
    }}>未经同意传播私密影像维权平台</h2>
    <p style={{ 
      color: '#94a3b8', 
      fontSize: '0.9rem',
      marginBottom: '30px'
    }}>-全流程维权指引-</p>

    <div style={{ display: 'flex', gap: '24px', marginBottom: '40px' }}>
      {[
        { icon: <Lock size={24} color="#38bdf8" />, text: "匿名评估" },
        { icon: <FileCheck size={24} color="#a78bfa" />, text: "证据固定" },
        { icon: <Scale size={24} color="#34d399" />, text: "专业律师" }
      ].map((item, i) => (
        <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
          <div style={{ 
            width: '50px', 
            height: '50px', 
            borderRadius: '12px',
            background: 'rgba(255,255,255,0.05)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            {item.icon}
          </div>
          <span style={{ color: '#f8fafc', fontSize: '0.8rem' }}>{item.text}</span>
        </div>
      ))}
    </div>

    <motion.div
      animate={{ y: [0, 8, 0] }}
      transition={{ duration: 1.5, repeat: Infinity }}
      style={{ marginBottom: '40px' }}
    >
      <ChevronDown size={24} color="#94a3b8" />
      <p style={{ color: '#94a3b8', fontSize: '0.8rem', marginTop: '8px' }}>向下滑动，开启案情评估</p>
    </motion.div>

    <p style={{ color: '#64748b', fontSize: '0.6rem', lineHeight: '1.4', marginBottom: '20px' }}>
      本平台遵循信息最小化收集原则，不获取任何个人敏感信息
    </p>

    <div style={{ marginTop: 'auto', textAlign: 'center' }}>
      <p style={{ 
        color: '#64748b', 
        fontSize: '0.65rem', 
        lineHeight: '1.5',
        maxWidth: '220px',
        margin: '0 auto'
      }}>
        中南民族大学项目组 & 余云霞律师团队<br/>
        联合支持
      </p>
    </div>
  </motion.div>
) : (
                    // 修复：主界面Tab栏完整显示，不被遮挡
                    <motion.div
                      key="main"
                      initial={{ opacity: 0, y: 50 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4 }}
                      style={{ height: '100%', width: '100%', display: 'flex', flexDirection: 'column' }}
                    >
                      {/* 顶部标题 */}
                      <div style={{ padding: '12px 16px', borderBottom: '1px solid rgba(255,255,255,0.05)', flexShrink: 0 }}>
                        <h3 style={{ color: '#f8fafc', fontSize: '1rem', margin: '0', fontWeight: 600 }}>密语助手</h3>
                      </div>

                      {/* 核心内容区：自适应高度，不挤压Tab */}
                      <div style={{ flex: 1, padding: '16px', overflowY: 'auto', overflowX: 'hidden', boxSizing: 'border-box' }}>
                        <AnimatePresence mode="wait">
                          {/* Tab1：智能体 */}
                          {activeTab === 'agent' && (
                            <motion.div 
                              key="agent"
                              initial={{ opacity: 0 }}
                              animate={{ opacity: 1 }}
                              exit={{ opacity: 0 }}
                              style={{ height: '100%', display: 'flex', flexDirection: 'column', gap: '16px' }}
                            >
                              <div style={{ 
                                alignSelf: 'flex-start',
                                background: 'rgba(56, 189, 248, 0.15)',
                                padding: '14px 18px',
                                borderRadius: '18px 18px 18px 4px',
                                maxWidth: '85%'
                              }}>
                                <motion.p 
                                  style={{ color: '#f8fafc', fontSize: '0.9rem', margin: '0' }}
                                  initial={{ opacity: 0 }}
                                  animate={{ opacity: 1 }}
                                  transition={{ duration: 0.5, delay: 0.2 }}
                                >
                                  你好！我是密语助手，为你提供匿名私密影像维权全流程指引
                                </motion.p>
                              </div>

                              <div style={{ marginTop: 'auto' }}>
                                <div style={{ 
                                  width: '100%',
                                  height: '44px',
                                  background: 'rgba(255,255,255,0.06)',
                                  borderRadius: '22px',
                                  padding: '0 18px',
                                  display: 'flex',
                                  alignItems: 'center',
                                  gap: '10px'
                                }}>
                                  <input 
                                    placeholder="输入你的问题..."
                                    style={{
                                      flex: 1,
                                      background: 'transparent',
                                      border: 'none',
                                      color: '#f8fafc',
                                      outline: 'none',
                                      fontSize: '0.9rem'
                                    }}
                                  />
                                  <motion.div 
                                    whileTap={{ scale: 0.9 }}
                                    style={{ width: '32px', height: '32px', borderRadius: '50%', background: '#38bdf8', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                                  >
                                    <MessageCircle size={16} color="#fff" />
                                  </motion.div>
                                </div>
                              </div>
                            </motion.div>
                          )}

                          {/* Tab2：维权工具箱 */}
                          {activeTab === 'toolbox' && (
                            <motion.div 
                              key="toolbox"
                              initial={{ opacity: 0 }}
                              animate={{ opacity: 1 }}
                              exit={{ opacity: 0 }}
                              style={{ height: '100%' }}
                            >
                              <h4 style={{ color: '#f8fafc', fontSize: '1.1rem', margin: '0 0 20px 0' }}>维权工具箱</h4>
                              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                                {[
                                  { title: '武汉本地维权指引', icon: <BookOpen size={20} />, color: '#38bdf8' },
                                  { title: '电子证据固定模板', icon: <FileCheck size={20} />, color: '#a78bfa' },
                                  { title: '平台投诉下架流程', icon: <FileText size={20} />, color: '#34d399' }
                                ].map((item, i) => (
                                  <motion.div
                                    key={i}
                                    whileHover={{ scale: 1.03 }}
                                    whileTap={{ scale: 0.97 }}
                                    style={{
                                      padding: '16px',
                                      background: 'rgba(255,255,255,0.05)',
                                      borderRadius: '12px',
                                      display: 'flex',
                                      alignItems: 'center',
                                      gap: '14px',
                                      border: '1px solid transparent'
                                    }}
                                  >
                                    <div style={{ color: item.color, width: '36px', height: '36px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                      {item.icon}
                                    </div>
                                    <span style={{ color: '#f8fafc', fontSize: '0.95rem', fontWeight: 500 }}>{item.title}</span>
                                  </motion.div>
                                ))}
                              </div>
                            </motion.div>
                          )}

                          {/* Tab3：专业律师咨询 */}
                          {activeTab === 'service' && (
                            <motion.div 
                              key="service"
                              initial={{ opacity: 0 }}
                              animate={{ opacity: 1 }}
                              exit={{ opacity: 0 }}
                              style={{ height: '100%' }}
                            >
                              <h4 style={{ color: '#f8fafc', fontSize: '1.1rem', margin: '0 0 20px 0' }}>专业律师咨询</h4>
                              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                                <motion.div 
                                  whileHover={{ scale: 1.03 }}
                                  style={{
                                    padding: '16px',
                                    background: 'rgba(56, 189, 248, 0.12)',
                                    borderRadius: '12px',
                                    border: '1px solid #38bdf833'
                                  }}
                                >
                                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
                                    <MessageCircle size={20} color="#38bdf8" />
                                    <h5 style={{ color: '#f8fafc', margin: '0', fontSize: '1rem' }}>在线匿名咨询</h5>
                                  </div>
                                  <p style={{ color: '#94a3b8', fontSize: '0.8rem', margin: '0' }}>实时对接专业律师，全程隐私保护</p>
                                </motion.div>

                                <motion.div 
                                  whileHover={{ scale: 1.03 }}
                                  style={{
                                    padding: '16px',
                                    background: 'rgba(167, 139, 250, 0.12)',
                                    borderRadius: '12px',
                                    border: '1px solid #a78bfa33'
                                  }}
                                >
                                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
                                    <Calendar size={20} color="#a78bfa" />
                                    <h5 style={{ color: '#f8fafc', margin: '0', fontSize: '1rem' }}>预约线下面谈</h5>
                                  </div>
                                  <p style={{ color: '#94a3b8', fontSize: '0.8rem', margin: '0' }}>武汉本地律所，一对一维权指导</p>
                                </motion.div>

                                <motion.button
                                  whileHover={{ scale: 1.05 }}
                                  whileTap={{ scale: 0.95 }}
                                  style={{
                                    marginTop: '10px',
                                    padding: '14px',
                                    background: '#38bdf8',
                                    color: '#fff',
                                    border: 'none',
                                    borderRadius: '12px',
                                    fontSize: '0.95rem',
                                    fontWeight: 600,
                                    cursor: 'pointer'
                                  }}
                                >
                                  立即发起律师咨询
                                </motion.button>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>

                      {/* 修复：底部Tab栏固定，完整显示 */}
                      <div style={{ 
                        height: '56px',
                        background: 'rgba(15,23,42,0.95)',
                        borderTop: '1px solid rgba(255,255,255,0.05)',
                        display: 'flex',
                        justifyContent: 'space-around',
                        alignItems: 'center',
                        flexShrink: 0,
                        zIndex: 15
                      }}>
                        {[
                          { id: 'agent', icon: <MessageSquare size={20} />, text: '智能体' },
                          { id: 'toolbox', icon: <BookOpen size={20} />, text: '工具箱' },
                          { id: 'service', icon: <PhoneCall size={20} />, text: '律师咨询' }
                        ].map((tab) => (
                          <motion.button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            whileTap={{ scale: 0.95 }}
                            style={{
                              display: 'flex',
                              flexDirection: 'column',
                              alignItems: 'center',
                              gap: '4px',
                              background: 'transparent',
                              border: 'none',
                              color: activeTab === tab.id ? '#38bdf8' : '#94a3b8',
                              cursor: 'pointer',
                              padding: '8px'
                            }}
                          >
                            {tab.icon}
                            <span style={{ fontSize: '0.7rem' }}>{tab.text}</span>
                          </motion.button>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* 关闭按钮 */}
                {isScrolled && (
                  <motion.button
                    onClick={() => setIsScrolled(false)}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    whileTap={{ scale: 0.9 }}
                    style={{
                      position: 'absolute',
                      top: '12px',
                      right: '12px',
                      width: '28px',
                      height: '28px',
                      borderRadius: '50%',
                      background: 'rgba(255,255,255,0.2)',
                      border: 'none',
                      color: '#f8fafc',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      zIndex: 25
                    }}
                  >
                    <X size={16} />
                  </motion.button>
                )}
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </PageContainer>
  );
}