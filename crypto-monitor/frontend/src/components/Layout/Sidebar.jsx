import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { 
  Home, 
  Twitter, 
  Wallet, 
  Building2, 
  Bell, 
  Settings, 
  CreditCard,
  Menu,
  X
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

const menuItems = [
  { icon: Home, label: '仪表盘', id: 'dashboard', active: true },
  { icon: Twitter, label: '推特监控', id: 'twitter' },
  { icon: Wallet, label: '钱包监控', id: 'wallet' },
  { icon: Building2, label: '贝莱德持仓', id: 'blackrock' },
  { icon: Bell, label: '通知中心', id: 'notifications' },
  { icon: Settings, label: '设置', id: 'settings' },
  { icon: CreditCard, label: '订阅管理', id: 'subscription' },
]

export function Sidebar({ activeItem, onItemClick, className, user, onLogout, isMobileMenuOpen, setIsMobileMenuOpen }) {
  const [isCollapsed, setIsCollapsed] = useState(false)
  const [isMobile, setIsMobile] = useState(false)

  // 检测屏幕尺寸
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768)
      if (window.innerWidth < 768) {
        setIsCollapsed(false) // 手机端不使用折叠模式
      }
    }
    
    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  const navigate = useNavigate()

  // 手机端点击菜单项后自动关闭侧边栏
  const handleItemClick = (itemId) => {
    onItemClick(itemId)
    if (isMobile && setIsMobileMenuOpen) {
      setIsMobileMenuOpen(false)
    }
    // 导航到对应的路由
    if (itemId === 'dashboard') {
      navigate('/')
    } else if (itemId === 'twitter') {
      navigate('/twitter-monitor')
    } else if (itemId === 'wallet') {
      navigate('/wallet-monitor')
    } else if (itemId === 'blackrock') {
      navigate('/blackrock')
    } else if (itemId === 'notifications') {
      navigate('/notifications')
    } else if (itemId === 'settings') {
      navigate('/settings')
    } else if (itemId === 'subscription') {
      navigate('/upgrade')
    }
  }

  // 手机端点击关闭按钮
  const handleClose = () => {
    if (isMobile && setIsMobileMenuOpen) {
      setIsMobileMenuOpen(false)
    } else {
      setIsCollapsed(!isCollapsed)
    }
  }

  const getTrialStatus = (user) => {
    if (!user || user.user_type !== 'TRIAL') return null;
    const trialEndDate = new Date(user.trial_end_date);
    const now = new Date();
    const diffTime = trialEndDate.getTime() - now.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    if (diffDays > 0) {
      return `试用期剩余 ${diffDays} 天`;
    } else {
      return '试用期已结束';
    }
  };

  return (
    <>
      {/* 手机端遮罩层 */}
      {isMobile && isMobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}
      
      <div className={cn(
        "flex flex-col h-full binance-sidebar transition-all duration-300 z-50",
        // 桌面端样式
        !isMobile && (isCollapsed ? "w-16" : "w-72"),
        // 手机端样式
        isMobile && "fixed left-0 top-0 w-80 h-full transform transition-transform duration-300",
        isMobile && (isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"),
        className
      )}>
        {/* Logo区域 */}
        <div className="flex items-center justify-between p-6" style={{borderBottom: '1px solid var(--color-border)'}}>
          {(!isCollapsed || isMobile) && (
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{background: 'var(--binance-yellow)'}}>
                <span className="font-bold text-lg" style={{color: 'var(--color-primary-foreground)'}}>₿</span>
              </div>
              <span className="font-semibold text-lg" style={{color: 'var(--color-foreground)'}}>币圈监控</span>
            </div>
          )}
          <Button
            variant="ghost"
            size="icon"
            onClick={handleClose}
            className="binance-button-secondary"
          >
            {isMobile ? <X className="h-4 w-4" /> : (isCollapsed ? <Menu className="h-4 w-4" /> : <X className="h-4 w-4" />)}
          </Button>
        </div>

        {/* 用户信息卡片 */}
        {(!isCollapsed || isMobile) && user && (
          <div className="p-4 mx-4 mt-4 rounded-lg" style={{background: 'var(--color-muted)'}}>
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{background: 'var(--binance-yellow)'}}>
                <span className="font-medium" style={{color: 'var(--color-primary-foreground)'}}>{user.username ? user.username.charAt(0) : 'U'}</span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-medium truncate" style={{color: 'var(--color-foreground)'}}>{user.username || '用户'}</p>
                {user.user_type === 'TRIAL' && (
                  <p className="text-sm" style={{color: 'var(--color-muted-foreground)'}}>{getTrialStatus(user)}</p>
                )}
                {user.user_type !== 'TRIAL' && (
                  <p className="text-sm" style={{color: 'var(--color-muted-foreground)'}}>{user.user_type === 'LIFETIME' ? '终身会员' : '付费会员'}</p>
                )}
              </div>
            </div>
          </div>
        )}

        {/* 导航菜单 */}
        <nav className="flex-1 p-4 space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon
            const isActive = activeItem === item.id
            
            return (
              <button
                key={item.id}
                className={cn(
                  "binance-sidebar-item w-full",
                  isActive && "active"
                )}
                onClick={() => handleItemClick(item.id)}
              >
                <Icon className={cn("h-4 w-4", (!isCollapsed || isMobile) && "mr-3")} />
                {(!isCollapsed || isMobile) && <span>{item.label}</span>}
              </button>
            )
          })}
        </nav>

        {/* 快捷操作区 */}
        {(!isCollapsed || isMobile) && (
          <div className="p-4" style={{borderTop: '1px solid var(--color-border)'}}>
            <button className="binance-button-primary w-full">
              升级到专业版
            </button>
            <button
              className="binance-button-secondary w-full mt-2"
              onClick={onLogout}
            >
              登出
            </button>
          </div>
        )}
      </div>
    </>
  )
}

