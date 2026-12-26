import { useNavigate, useLocation, Link } from 'react-router-dom';
import {
  Mic2,
  Building2,
  Sparkles,
  Briefcase,
  GraduationCap,
  MoreHorizontal,
  Share2,
  Settings,
} from 'lucide-react';
import { Button } from './ui/button';
import { cn } from '@/lib/utils';
import { useAdminStatus } from '@/hooks/useAdminStatus';
import logoHorizontalUrl from '@/assets/logos/doubaowork-logo-horizontal-black.png';
import { Image } from '@client/src/components/ui/image';

export type ContentCategory =
  | 'all'
  | 'kol'
  | 'customer'
  | 'product'
  | 'career'
  | 'tutorial'
  | 'other';

interface CategoryItem {
  key: ContentCategory;
  label: string;
  icon: React.ReactNode;
}

const categories: CategoryItem[] = [
  { key: 'all', label: '全部更新', icon: <Sparkles className="w-4 h-4" /> },
  { key: 'kol', label: 'KOL 分享', icon: <Mic2 className="w-4 h-4" /> },
  { key: 'customer', label: '客户用例', icon: <Building2 className="w-4 h-4" /> },
  { key: 'product', label: '产品更新', icon: <Sparkles className="w-4 h-4" /> },
  { key: 'career', label: '职业用法', icon: <Briefcase className="w-4 h-4" /> },
  { key: 'tutorial', label: '使用教程', icon: <GraduationCap className="w-4 h-4" /> },
  { key: 'other', label: '其他', icon: <MoreHorizontal className="w-4 h-4" /> },
];

interface SidebarProps {
  onNavigate?: () => void;
}

const Sidebar = ({ onNavigate }: SidebarProps) => {
  const navigate = useNavigate();
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const currentCategory = (searchParams.get('category') || 'all') as ContentCategory;
  const { isAdmin } = useAdminStatus();

  const handleCategory = (key: ContentCategory) => {
    const params = new URLSearchParams(location.search);
    if (key === 'all') {
      params.delete('category');
    } else {
      params.set('category', key);
    }
    navigate(`/?${params.toString()}`);
    onNavigate?.();
  };

  return (
    <div className="flex flex-col h-full">
        <div className="px-5 pt-5 pb-5 border-b border-sidebar-border">
          <Link to="/" onClick={onNavigate} className="inline-block">
            <Image
              src={logoHorizontalUrl}
              alt="豆包工作"
              className="h-9 w-auto"
            />
          </Link>
        <div className="mt-4">
          <span className="section-heading text-sm font-semibold text-foreground">
            对外传播案例
          </span>
        </div>
      </div>

      <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
        <div className="px-3 pb-2 text-[11px] font-medium text-muted-foreground uppercase tracking-wider">
          内容分类
        </div>
        {categories.map((cat) => (
          <button
            key={cat.key}
            onClick={() => handleCategory(cat.key)}
            className={cn(
              'w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm transition-all text-left',
              currentCategory === cat.key
                ? 'bg-sidebar-accent text-sidebar-accent-foreground font-medium'
                : 'text-sidebar-foreground/80 hover:bg-sidebar-accent/50 hover:text-sidebar-foreground',
            )}
          >
            <span
              className={cn(
                'w-1 h-1 rounded-full transition-all',
                currentCategory === cat.key ? 'bg-primary scale-125' : 'bg-transparent',
              )}
            />
            {cat.icon}
            <span className="flex-1">{cat.label}</span>
          </button>
        ))}
      </nav>

      <div className="p-3 space-y-3 border-t border-sidebar-border">
        {isAdmin && (
          <Button
            variant="ghost"
            size="sm"
            className="w-full justify-start text-muted-foreground hover:text-foreground hover:bg-sidebar-accent"
            asChild
          >
            <Link to="/admin" onClick={onNavigate}>
              <Settings className="w-4 h-4 mr-2" />
              内容管理
            </Link>
          </Button>
        )}
        <Link
          to="/share"
          onClick={onNavigate}
          className="block group border border-border rounded-xl p-4 transition-all hover:border-primary/40 hover:bg-primary/5"
        >
          <div className="flex items-center gap-2 mb-1.5">
            <Share2 className="w-4 h-4 text-foreground" />
            <span className="font-semibold text-sm text-foreground">分享内容与实践</span>
          </div>
          <p className="text-xs text-muted-foreground leading-relaxed mb-3">
            有好内容想让更多人看到，或有真实实践值得分享？
          </p>
          <span className="inline-flex items-center text-xs font-medium text-primary group-hover:underline">
            我要分享
            <svg
              className="w-3.5 h-3.5 ml-0.5 transition-transform group-hover:translate-x-0.5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg>
          </span>
        </Link>
      </div>
    </div>
  );
};

export default Sidebar;
