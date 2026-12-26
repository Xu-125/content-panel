import { useEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams, useNavigate, Link } from 'react-router-dom';
import { Search, Grid3X3, Image, Video, Share2, ZoomIn } from 'lucide-react';
import { logger } from '@lark-apaas/client-toolkit/logger';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import ContentCard from '@/components/ContentCard';
import bannerUrl from '@/assets/banner/hero-banner.png';
import { contentApi } from '@/api';
import type { ContentItem, ContentCategory, MediaType } from '@shared/api.interface';
import { Image as ImageComp } from '@client/src/components/ui/image';
import {
  Dialog,
  DialogContent,
  DialogTrigger,
} from '@/components/ui/dialog';

const GAP = 16;
const CARD_BODY_EST_HEIGHT = 88;

function estimateCardHeight(item: ContentItem, colWidth: number): number {
  const coverRatio = item.mediaType === 'video' ? 4 / 3 : 1 / 2.35;
  const coverHeight = colWidth * coverRatio;
  return coverHeight + CARD_BODY_EST_HEIGHT;
}

function useColumnCount(): number {
  const [colCount, setColCount] = useState(3);

  useEffect(() => {
    const updateCols = () => {
      const w = window.innerWidth;
      if (w < 640) setColCount(1);
      else if (w < 1024) setColCount(2);
      else setColCount(3);
    };
    updateCols();
    window.addEventListener('resize', updateCols);
    return () => window.removeEventListener('resize', updateCols);
  }, []);

  return colCount;
}

function sortContentItems(
  items: ContentItem[],
  category: ContentCategory | 'all',
): ContentItem[] {
  const showProductPriority = category === 'all';

  return [...items].sort((a, b) => {
    if (showProductPriority) {
      const aHasProduct = a.categories.includes('product');
      const bHasProduct = b.categories.includes('product');
      if (aHasProduct && !bHasProduct) return -1;
      if (!aHasProduct && bHasProduct) return 1;
    }

    if (a.publishDate !== b.publishDate) {
      return a.publishDate > b.publishDate ? -1 : 1;
    }

    return a.id.localeCompare(b.id);
  });
}

function distributeToColumns(
  items: ContentItem[],
  colCount: number,
  colWidth: number,
): ContentItem[][] {
  const columns: ContentItem[][] = Array.from({ length: colCount }, () => []);
  const colHeights = Array(colCount).fill(0);

  for (const item of items) {
    let shortestIdx = 0;
    for (let i = 1; i < colCount; i += 1) {
      if (colHeights[i] < colHeights[shortestIdx]) {
        shortestIdx = i;
      }
    }
    columns[shortestIdx].push(item);
    colHeights[shortestIdx] += estimateCardHeight(item, colWidth) + GAP;
  }

  return columns;
}

const HomePage = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const category = (searchParams.get('category') || 'all') as ContentCategory | 'all';
  const mediaType = (searchParams.get('mediaType') || 'all') as MediaType | 'all';
  const [searchInput, setSearchInput] = useState('');
  const [keyword, setKeyword] = useState('');
  const [items, setItems] = useState<ContentItem[]>([]);
  const [loading, setLoading] = useState(true);
  const colCount = useColumnCount();
  const [bannerZoomOpen, setBannerZoomOpen] = useState(false);
  const bannerImgRef = useRef<HTMLImageElement>(null);

  const [containerWidth, setContainerWidth] = useState(1024);

  useEffect(() => {
    const el = document.querySelector('[data-masonry-container]') as HTMLElement | null;
    if (!el) return;

    const measure = () => {
      if (el.clientWidth > 0) setContainerWidth(el.clientWidth);
    };
    measure();

    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [colCount, loading]);

  const sortedItems = useMemo(
    () => sortContentItems(items, category),
    [items, category],
  );

  const colWidth = useMemo(() => {
    if (containerWidth <= 0 || colCount <= 0) return 300;
    return (containerWidth - GAP * (colCount - 1)) / colCount;
  }, [containerWidth, colCount]);

  const columns = useMemo(
    () =>
      containerWidth > 0 ? distributeToColumns(sortedItems, colCount, colWidth) : [],
    [sortedItems, colCount, colWidth, containerWidth],
  );

  useEffect(() => {
    const timer = setTimeout(() => {
      setKeyword(searchInput.trim());
    }, 300);
    return () => clearTimeout(timer);
  }, [searchInput]);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    contentApi
      .fetchContentList({
        category,
        mediaType,
        keyword: keyword || undefined,
      })
      .then((res) => {
        if (!cancelled) {
          setItems(res.items);
          setLoading(false);
        }
      })
      .catch((err) => {
        logger.error('加载内容失败', err);
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [category, mediaType, keyword]);

  const handleMediaTypeChange = (type: MediaType | 'all') => {
    const params = new URLSearchParams(searchParams);
    if (type === 'all') {
      params.delete('mediaType');
    } else {
      params.set('mediaType', type);
    }
    navigate(`/?${params.toString()}`);
  };

  const handleLike = async (id: string) => {
    const result = await contentApi.toggleLike(id);
    setItems((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, liked: result.liked, likeCount: result.likeCount }
          : item,
      ),
    );
    return result;
  };

  const mediaTabs = [
    { key: 'all', label: '全部', icon: <Grid3X3 className="w-3.5 h-3.5" /> },
    { key: 'image', label: '图文', icon: <Image className="w-3.5 h-3.5" /> },
    { key: 'video', label: '视频', icon: <Video className="w-3.5 h-3.5" /> },
  ] as const;

  return (
    <div className="min-h-screen">
      <div className="w-full bg-white border-b border-border">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-5 md:py-7">
          <Dialog open={bannerZoomOpen} onOpenChange={setBannerZoomOpen}>
            <DialogTrigger asChild>
              <button
                type="button"
                className="group w-full text-left relative"
                aria-label="查看大图"
              >
                <ImageComp
                  src={bannerUrl}
                  alt="豆包工作 AI同事"
                  className="w-full h-auto rounded-lg"
                />
                <div className="absolute top-3 right-3 md:top-4 md:right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="bg-white/90 backdrop-blur-sm rounded-full p-2 shadow-md border border-border">
                    <ZoomIn className="w-4 h-4 text-foreground" />
                  </div>
                </div>
                <span className="sr-only">点击放大</span>
              </button>
            </DialogTrigger>
            <DialogContent className="max-w-[95vw] p-0 bg-transparent border-none shadow-none">
              <ImageComp
                src={bannerUrl}
                alt="豆包工作 AI同事"
                className="w-full h-auto rounded-lg"
              />
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 md:px-8 py-6 md:py-8">
        <div className="mb-6 md:mb-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="flex items-end gap-4">
              <div>
                <h2 className="section-heading text-2xl md:text-[28px] text-foreground">更新</h2>
              </div>
              <div className="hidden sm:flex items-center gap-1 bg-muted/70 rounded-lg p-1">
                {mediaTabs.map((tab) => (
                  <button
                    key={tab.key}
                    onClick={() => handleMediaTypeChange(tab.key)}
                    className={cn(
                      'inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm transition-all',
                      mediaType === tab.key
                        ? 'bg-white text-foreground shadow-sm font-medium'
                        : 'text-muted-foreground hover:text-foreground',
                    )}
                  >
                    {tab.icon}
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-3 flex-wrap">
              <div className="relative w-48 md:w-56 flex-shrink-0">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="搜索标题、客户、职业、教程主题..."
                  value={searchInput}
                  onChange={(e) => setSearchInput(e.target.value)}
                  className="pl-9 bg-card h-9"
                  aria-label="搜索内容"
                />
              </div>
              <Link to="/share" className="flex-shrink-0">
                <Button variant="outline" size="default" className="h-9 font-medium border-border hover:bg-accent shadow-sm">
                  <Share2 className="w-4 h-4 mr-1.5" />
                  我要分享
                </Button>
              </Link>
            </div>
          </div>

          <div className="sm:hidden flex items-center gap-1 bg-muted/70 rounded-lg p-1 mt-4">
            {mediaTabs.map((tab) => (
              <button
                key={tab.key}
                onClick={() => handleMediaTypeChange(tab.key)}
                className={cn(
                  'flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-md text-sm transition-all',
                  mediaType === tab.key
                    ? 'bg-white text-foreground shadow-sm font-medium'
                    : 'text-muted-foreground',
                )}
              >
                {tab.icon}
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="flex" style={{ gap: `${GAP}px`, width: '100%' }}>
            {[...Array(Math.min(colCount, 3))].map((_, colIdx) => (
              <div key={colIdx} className="flex-1 flex flex-col" style={{ gap: `${GAP}px` }}>
                {[...Array(2)].map((_, i) => (
                  <div
                    key={i}
                    className="bg-white rounded-xl border border-border overflow-hidden animate-pulse shadow-sm"
                  >
                    <div
                      className={
                        (colIdx + i) % 3 === 0
                          ? 'aspect-[3/4] bg-muted'
                          : 'aspect-[2.35/1] bg-muted'
                      }
                    />
                    <div className="p-4 space-y-2.5">
                      <div className="h-4 bg-muted rounded w-3/4" />
                      <div className="h-3 bg-muted rounded w-1/2" />
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>
        ) : items.length === 0 ? (
          <div className="text-center py-20 text-muted-foreground">
            <p>暂无相关内容</p>
            <p className="text-sm mt-2">换个关键词或分类试试</p>
          </div>
        ) : (
          <div
            data-masonry-container
            data-ai-section-type="card-list"
            className="flex"
            style={{ gap: `${GAP}px` }}
          >
            {columns.map((col, colIdx) => (
              <div
                key={colIdx}
                className="flex-1 flex flex-col"
                style={{ gap: `${GAP}px`, minWidth: 0 }}
              >
                {col.map((item, idx) => (
                  <div
                    key={item.id}
                    className="rise"
                    style={{ animationDelay: `${(colIdx * 2 + idx) * 40}ms` }}
                  >
                    <ContentCard item={item} onLike={handleLike} />
                  </div>
                ))}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default HomePage;
