import { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

// 1. 导入你的页面组件
import CoverPage from './components/CoverPage';
import VictimPage from './components/VictimPage';
import DilemmaPage from './components/DilemmaPage';
import ResultPage from './components/ResultPage';
import PlanPage from './components/PlanPage';
import FuturePage from './components/FuturePage'; 
import FinalPage from './components/FinalPage';

export default function App() {
  const pages = [
    CoverPage, 
    VictimPage, 
    DilemmaPage, 
    ResultPage,
    PlanPage,
    FuturePage,
    FinalPage, 
  ];

  const [page, setPage] = useState(1);
  const totalPages = pages.length; 
  const CurrentPage = pages[page - 1]; 

  return (
    <div style={{ backgroundColor: '#05080f', color: 'white', height: '100vh', width: '100vw', overflow: 'hidden', fontFamily: '"PingFang SC", sans-serif', position: 'relative' }}>
      
      {/* 全局背景装饰 */}
      <div style={{ position: 'absolute', inset: 0, opacity: 0.3, backgroundImage: 'radial-gradient(#1e293b 1px, transparent 1px)', backgroundSize: '40px 40px', zIndex: 1 }} />
      <div style={{ position: 'absolute', top: '10%', left: '20%', width: '40vw', height: '40vw', background: 'radial-gradient(circle, rgba(56,189,248,0.08) 0%, transparent 70%)', zIndex: 0 }} />
      
      {/* 动态页面渲染 */}
      <div style={{ position: 'relative', zIndex: 10, height: '100%', width: '100%', display: 'flex', flexDirection: 'column' }}>
        <AnimatePresence mode="wait">
          {/* 通过 key 确保翻页动画触发 */}
          <CurrentPage key={page} />
        </AnimatePresence>
      </div>

      {/* 底部进度指示器 */}
      <div style={{ position: 'fixed', bottom: 40, left: '50%', transform: 'translateX(-50%)', display: 'flex', gap: '12px', zIndex: 20 }}>
        {pages.map((_, i) => (
          <div 
            key={i} 
            style={{ 
              height: '3px', 
              width: page === (i + 1) ? '40px' : '12px', 
              background: page === (i + 1) ? '#38bdf8' : '#1e293b', 
              borderRadius: '4px', 
              transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)' 
            }} 
          />
        ))}
      </div>

      {/* 控制按钮区域 */}
      <div style={{ position: 'fixed', bottom: 30, right: 40, zIndex: 30 }}>
        {page < totalPages ? (
          <button 
            onClick={() => setPage(p => p + 1)}
            style={{ display: 'flex', alignItems: 'center', gap: '8px', background: 'rgba(56,189,248,0.1)', color: '#38bdf8', border: '1px solid rgba(56,189,248,0.3)', padding: '10px 24px', borderRadius: '30px', cursor: 'pointer', backdropFilter: 'blur(10px)', transition: 'all 0.3s', fontSize: '1rem' }}
          >
            下一页 <ArrowRight size={18} />
          </button>
        ) : (
          <button 
            onClick={() => setPage(1)}
            style={{ display: 'flex', alignItems: 'center', gap: '8px', background: 'rgba(148,163,184,0.1)', color: '#94a3b8', border: '1px solid rgba(148,163,184,0.3)', padding: '10px 24px', borderRadius: '30px', cursor: 'pointer', backdropFilter: 'blur(10px)', transition: 'all 0.3s', fontSize: '1rem' }}
          >
            返回首页
          </button>
        )}
      </div>
    </div>
  );
}