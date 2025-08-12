import { Bell, Search, User, Menu } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useState, useEffect } from 'react'

export function Header({ onNotificationClick, user, onMenuClick }) {
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768)
    }
    
    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  return (
    <header className="h-16 binance-nav flex items-center justify-between px-4 md:px-6">
      {/* 左侧区域 */}
      <div className="flex items-center space-x-4">
        {/* 手机端菜单按钮 */}
        {isMobile && (
          <button
            className="binance-button-secondary"
            onClick={onMenuClick}
          >
            <Menu className="h-5 w-5" />
          </button>
        )}
        
        {/* 欢迎信息 */}
        <h1 className="text-lg md:text-2xl font-semibold" style={{color: 'var(--color-foreground)'}}>
          欢迎回来，<span style={{color: 'var(--binance-yellow)'}}>{user ? user.username : '访客'}</span>
        </h1>
      </div>

      {/* 右侧操作区 */}
      <div className="flex items-center space-x-2 md:space-x-4">
        {/* 搜索框 - 桌面端显示 */}
        {!isMobile && (
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4" style={{color: 'var(--color-muted-foreground)'}} />
            <input
              placeholder="搜索推文或钱包地址..."
              className="binance-input pl-10 w-80"
            />
          </div>
        )}

        {/* 手机端搜索按钮 */}
        {isMobile && (
          <button className="binance-button-secondary">
            <Search className="h-5 w-5" />
          </button>
        )}

        {/* 通知按钮 */}
        <button
          onClick={onNotificationClick}
          className="binance-button-secondary relative"
        >
          <Bell className="h-5 w-5" />
          <span className="absolute -top-1 -right-1 h-5 w-5 text-xs rounded-full flex items-center justify-center" style={{background: 'var(--binance-red)', color: 'var(--color-destructive-foreground)'}}>
            5
          </span>
        </button>

        {/* 用户头像 */}
        <button 
          className="binance-button-secondary"
          onClick={() => window.location.href = 
            user ? 
            (user.user_type === 'GUEST' ? '/login' : '/settings') : 
            '/login'
          }
        >
          <User className="h-5 w-5" />
        </button>
      </div>
    </header>
  )
}


