import { useEffect, useState } from 'react';
import { Search, Plus, Trash2, FileText, ExternalLink, Tag } from 'lucide-react';
import { toast } from 'sonner';
import { logger } from '@lark-apaas/client-toolkit/logger';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { contentApi } from '@/api';
import AdminGuard from './AdminGuard';
import type {
  ContentCategory,
  ContentItem,
  DocLink,
} from '@shared/api.interface';
import { UniversalLink } from '@lark-apaas/client-toolkit/components/UniversalLink';

const CATEGORY_OPTIONS: { value: ContentCategory; label: string }[] = [
  { value: 'kol', label: 'KOL 分享' },
  { value: 'customer', label: '客户用例' },
  { value: 'product', label: '产品更新' },
  { value: 'career', label: '职业用法' },
  { value: 'tutorial', label: '使用教程' },
  { value: 'other', label: '其他' },
];

const categoryLabelMap: Record<string, string> = CATEGORY_OPTIONS.reduce(
  (acc, opt) => {
    acc[opt.value] = opt.label;
    return acc;
  },
  {} as Record<string, string>,
);

const AdminPage = () => {
  const [keyword, setKeyword] = useState('');
  const [searchInput, setSearchInput] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<ContentCategory | 'all'>('all');
  const [items, setItems] = useState<ContentItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [editingTitleId, setEditingTitleId] = useState<string | null>(null);
  const [editingTitleValue, setEditingTitleValue] = useState('');
  const [savingTitle, setSavingTitle] = useState(false);

  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingTitle, setEditingTitle] = useState('');
  const [docLinksDraft, setDocLinksDraft] = useState<DocLink[]>([]);
  const [savingDocLinks, setSavingDocLinks] = useState(false);

  const [categoriesDialogOpen, setCategoriesDialogOpen] = useState(false);
  const [categoriesEditingId, setCategoriesEditingId] = useState<string | null>(null);
  const [categoriesDraft, setCategoriesDraft] = useState<ContentCategory[]>([]);
  const [savingCategories, setSavingCategories] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setKeyword(searchInput.trim());
    }, 300);
    return () => clearTimeout(timer);
  }, [searchInput]);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);
    contentApi
      .fetchAdminContentList({
        keyword: keyword || undefined,
        category: categoryFilter,
      })
      .then((res) => {
        if (!cancelled) {
          setItems(res.items);
          setLoading(false);
        }
      })
      .catch((err) => {
        logger.error('加载管理内容列表失败', err);
        if (!cancelled) {
          setError(
            err?.response?.data?.error?.message ||
              '加载失败，请刷新页面重试',
          );
          setLoading(false);
        }
      });
    return () => {
      cancelled = true;
    };
  }, [keyword, categoryFilter]);

  const openCategoriesDialog = (item: ContentItem) => {
    setCategoriesEditingId(item.id);
    setCategoriesDraft([...item.categories]);
    setCategoriesDialogOpen(true);
  };

  const closeCategoriesDialog = () => {
    if (savingCategories) return;
    setCategoriesDialogOpen(false);
    setCategoriesEditingId(null);
    setCategoriesDraft([]);
  };

  const toggleCategory = (cat: ContentCategory) => {
    setCategoriesDraft((prev) =>
      prev.includes(cat)
        ? prev.filter((c) => c !== cat)
        : [...prev, cat],
    );
  };

  const saveCategories = async () => {
    if (!categoriesEditingId) return;
    const originalItems = items;
    setSavingCategories(true);
    setItems((prev) =>
      prev.map((item) =>
        item.id === categoriesEditingId
          ? { ...item, categories: categoriesDraft }
          : item,
      ),
    );
    try {
      await contentApi.adminUpdateContent(categoriesEditingId, {
        categories: categoriesDraft,
      });
      toast.success('分类已更新');
      setCategoriesDialogOpen(false);
      setCategoriesEditingId(null);
      setCategoriesDraft([]);
    } catch (err) {
      logger.error('更新分类失败', err);
      setItems(originalItems);
      const msg =
        (err as any)?.response?.data?.error?.message || '更新失败，请重试';
      toast.error(msg);
    } finally {
      setSavingCategories(false);
    }
  };

  const startEditTitle = (item: ContentItem) => {
    setEditingTitleId(item.id);
    setEditingTitleValue(item.title);
  };

  const cancelEditTitle = () => {
    if (savingTitle) return;
    setEditingTitleId(null);
    setEditingTitleValue('');
  };

  const saveTitle = async (id: string) => {
    const trimmed = editingTitleValue.trim();
    if (!trimmed) {
      toast.error('标题不能为空');
      return;
    }
    const originalItems = items;
    setSavingTitle(true);
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, title: trimmed } : item)),
    );
    try {
      await contentApi.adminUpdateContent(id, { title: trimmed });
      toast.success('标题已更新');
      setEditingTitleId(null);
      setEditingTitleValue('');
    } catch (err) {
      logger.error('更新标题失败', err);
      setItems(originalItems);
      const msg =
        (err as any)?.response?.data?.error?.message || '更新失败，请重试';
      toast.error(msg);
    } finally {
      setSavingTitle(false);
    }
  };

  const openDocLinksDialog = (item: ContentItem) => {
    setEditingId(item.id);
    setEditingTitle(item.title);
    setDocLinksDraft(item.docLinks.map((link) => ({ ...link })));
    setDialogOpen(true);
  };

  const closeDocLinksDialog = () => {
    if (savingDocLinks) return;
    setDialogOpen(false);
    setEditingId(null);
    setDocLinksDraft([]);
  };

  const addDocLink = () => {
    setDocLinksDraft((prev) => [...prev, { title: '', url: '' }]);
  };

  const removeDocLink = (index: number) => {
    setDocLinksDraft((prev) => prev.filter((_, i) => i !== index));
  };

  const updateDocLink = (index: number, field: 'title' | 'url', value: string) => {
    setDocLinksDraft((prev) =>
      prev.map((link, i) => (i === index ? { ...link, [field]: value } : link)),
    );
  };

  const saveDocLinks = async () => {
    if (!editingId) return;
    const invalid = docLinksDraft.some((link) => !link.title.trim() || !link.url.trim());
    if (invalid) {
      toast.error('请填写完整的文档标题和链接');
      return;
    }
    setSavingDocLinks(true);
    try {
      const result = await contentApi.adminUpdateContent(editingId, {
        docLinks: docLinksDraft,
      });
      setItems((prev) =>
        prev.map((item) =>
          item.id === editingId ? { ...item, docLinks: result.docLinks } : item,
        ),
      );
      toast.success('文档链接已更新');
      setDialogOpen(false);
      setEditingId(null);
      setDocLinksDraft([]);
    } catch (err) {
      logger.error('更新文档链接失败', err);
      const msg =
        (err as any)?.response?.data?.error?.message || '更新失败，请重试';
      toast.error(msg);
    } finally {
      setSavingDocLinks(false);
    }
  };

  return (
    <AdminGuard>
      <div className="min-h-screen bg-background">
        <div className="max-w-6xl mx-auto px-4 md:px-8 py-6 md:py-8">
          <div className="mb-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-5">
              <div>
                <h1 className="section-heading text-2xl text-foreground">内容管理</h1>
                <p className="text-sm text-muted-foreground mt-1.5">
                  编辑标题、分类与文档链接
                </p>
              </div>
              <div className="relative flex-1 sm:w-80">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="按标题搜索..."
                  value={searchInput}
                  onChange={(e) => setSearchInput(e.target.value)}
                  className="pl-9 w-full bg-card h-10"
                  aria-label="搜索内容标题"
                />
              </div>
            </div>
            <div className="flex items-center gap-3 flex-wrap">
              <div className="flex items-center gap-2">
                <span className="text-sm text-muted-foreground">分类：</span>
                <Select
                  value={categoryFilter}
                  onValueChange={(val) =>
                    setCategoryFilter(val as ContentCategory | 'all')
                  }
                >
                  <SelectTrigger size="sm" className="w-36 h-9">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">全部分类</SelectItem>
                    {CATEGORY_OPTIONS.map((opt) => (
                      <SelectItem key={opt.value} value={opt.value}>
                        {opt.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <span className="text-sm text-muted-foreground">
                共 <span className="font-medium text-foreground">{(items || []).length}</span> 条
              </span>
            </div>
          </div>

          {loading ? (
            <div className="bg-card rounded-xl border border-border p-8 text-center text-muted-foreground shadow-sm">
              加载中...
            </div>
          ) : error ? (
            <div className="bg-card rounded-xl border border-border p-8 text-center text-destructive shadow-sm">
              {error}
            </div>
          ) : (items || []).length === 0 ? (
            <div className="bg-card rounded-xl border border-border p-12 text-center text-muted-foreground shadow-sm">
              <p>暂无内容</p>
              <p className="text-sm mt-2">换个关键词试试</p>
            </div>
          ) : (
            <div className="bg-card rounded-xl border border-border overflow-hidden shadow-sm overflow-x-auto">
              <Table className="min-w-[720px]">
                <TableHeader className="bg-muted/50">
                  <TableRow className="hover:bg-transparent">
                    <TableHead className="w-[32%] text-muted-foreground font-medium text-xs">
                      源推文标题
                    </TableHead>
                    <TableHead className="w-[8%] text-muted-foreground font-medium text-xs">
                      类型
                    </TableHead>
                    <TableHead className="w-[18%] text-muted-foreground font-medium text-xs">
                      分类
                    </TableHead>
                    <TableHead className="w-[10%] text-muted-foreground font-medium text-xs">
                      原稿
                    </TableHead>
                    <TableHead className="w-[15%] text-muted-foreground font-medium text-xs">
                      跳转链接
                    </TableHead>
                    <TableHead className="w-[17%] text-right text-muted-foreground font-medium text-xs">
                      操作
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {(items || []).map((item) => (
                    <TableRow key={item.id} className="hover:bg-accent/30">
                      <TableCell className="font-medium text-foreground max-w-xs">
                        {editingTitleId === item.id ? (
                          <Input
                            value={editingTitleValue}
                            onChange={(e) => setEditingTitleValue(e.target.value)}
                            onBlur={() => saveTitle(item.id)}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter') saveTitle(item.id);
                              if (e.key === 'Escape') cancelEditTitle();
                            }}
                            className="text-sm font-medium"
                            autoFocus
                            disabled={savingTitle}
                            aria-label="编辑源推文标题"
                          />
                        ) : (
                          <button
                            onClick={() => startEditTitle(item)}
                            className="text-left block w-full truncate hover:text-primary transition-colors"
                            title={item.title}
                            aria-label={`编辑标题：${item.title}`}
                          >
                            {item.title}
                          </button>
                        )}
                      </TableCell>
                      <TableCell>
                        <span className="inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium bg-muted text-foreground border border-border">
                          {item.mediaType === 'video' ? '视频' : '图文'}
                        </span>
                      </TableCell>
                      <TableCell>
                        <button
                          onClick={() => openCategoriesDialog(item)}
                          className="flex flex-wrap gap-1 items-center hover:bg-accent/50 rounded-md px-1.5 py-1 -ml-1.5 transition-colors max-w-full"
                          aria-label={`编辑分类：${item.categories
                            .map((c) => categoryLabelMap[c] || c)
                            .join('、')}`}
                          title="点击编辑分类"
                        >
                          {item.categories.length === 0 ? (
                            <span className="text-xs text-muted-foreground">未分类</span>
                          ) : (
                            <>
                              {item.categories.slice(0, 2).map((cat) => (
                                <Badge
                                  key={cat}
                                  variant="outline"
                                  className="text-xs bg-muted/50 text-foreground border-border"
                                >
                                  {categoryLabelMap[cat] || cat}
                                </Badge>
                              ))}
                              {item.categories.length > 2 && (
                                <Badge variant="outline" className="text-xs">
                                  +{item.categories.length - 2}
                                </Badge>
                              )}
                            </>
                          )}
                          <Tag className="w-3 h-3 text-muted-foreground ml-0.5" />
                        </button>
                      </TableCell>
                      <TableCell className="text-muted-foreground">
                        {item.docLinks.length} 个
                      </TableCell>
                      <TableCell>
                        {item.socialLinks.length > 0 ? (
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button
                                variant="ghost"
                                size="sm"
                                className="h-7 px-2 text-xs text-muted-foreground gap-1 hover:text-primary hover:bg-primary/5"
                              >
                                <ExternalLink className="w-3.5 h-3.5" />
                                {item.socialLinks.length} 个
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="start">
                              {item.socialLinks.map((link, idx) => (
                                <DropdownMenuItem key={idx} asChild>
                                  <UniversalLink
                                    to={link.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-xs"
                                  >
                                    {link.platform}
                                  </UniversalLink>
                                </DropdownMenuItem>
                              ))}
                            </DropdownMenuContent>
                          </DropdownMenu>
                        ) : (
                          <span className="text-muted-foreground text-xs">无</span>
                        )}
                      </TableCell>
                      <TableCell className="text-right">
                        <Dialog
                          open={dialogOpen && editingId === item.id}
                          onOpenChange={(open) => {
                            if (!open) closeDocLinksDialog();
                            else openDocLinksDialog(item);
                          }}
                        >
                          <DialogTrigger asChild>
                            <Button variant="outline" size="sm" className="gap-1.5 h-8">
                              <FileText className="w-3.5 h-3.5" />
                              编辑文档链接
                            </Button>
                          </DialogTrigger>
                        </Dialog>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </div>

        <Dialog
          open={categoriesDialogOpen}
          onOpenChange={(open) => !open && closeCategoriesDialog()}
        >
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>编辑分类</DialogTitle>
              <DialogDescription>可多选，至少选择一个分类</DialogDescription>
            </DialogHeader>

            <div className="space-y-2 py-2">
              {CATEGORY_OPTIONS.map((opt) => (
                <label
                  key={opt.value}
                  className="flex items-center gap-3 p-3 rounded-lg hover:bg-primary/5 cursor-pointer transition-colors border border-transparent hover:border-primary/20"
                >
                  <Checkbox
                    checked={categoriesDraft.includes(opt.value)}
                    onCheckedChange={() => toggleCategory(opt.value)}
                    id={`cat-${opt.value}`}
                  />
                  <span className="text-sm text-foreground">{opt.label}</span>
                </label>
              ))}
            </div>

            <DialogFooter>
              <Button variant="outline" onClick={closeCategoriesDialog} disabled={savingCategories}>
                取消
              </Button>
              <Button
                onClick={saveCategories}
                disabled={savingCategories || categoriesDraft.length === 0}
                className="bg-primary hover:bg-primary/90 text-primary-foreground"
              >
                {savingCategories ? '保存中...' : '保存'}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        <Dialog open={dialogOpen} onOpenChange={(open) => !open && closeDocLinksDialog()}>
          <DialogContent className="sm:max-w-xl">
            <DialogHeader>
              <DialogTitle>编辑文档链接</DialogTitle>
              <DialogDescription className="truncate">{editingTitle}</DialogDescription>
            </DialogHeader>

            <div className="space-y-3 max-h-[60vh] overflow-y-auto pr-1">
              {docLinksDraft.length === 0 ? (
                <div className="text-center py-6 text-muted-foreground text-sm">
                  暂无文档链接，点击下方按钮添加
                </div>
              ) : (
                docLinksDraft.map((link, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-2 p-3 bg-muted/30 rounded-lg"
                  >
                    <div className="flex-1 space-y-2">
                      <Input
                        placeholder="文档标题"
                        value={link.title}
                        onChange={(e) => updateDocLink(index, 'title', e.target.value)}
                      />
                      <Input
                        placeholder="文档链接 URL"
                        value={link.url}
                        onChange={(e) => updateDocLink(index, 'url', e.target.value)}
                      />
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => removeDocLink(index)}
                      aria-label={`删除第 ${index + 1} 条文档链接`}
                      className="text-muted-foreground hover:text-destructive hover:bg-destructive/10 mt-1"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                ))
              )}
            </div>

            <Button
              variant="outline"
              size="sm"
              onClick={addDocLink}
              className="w-full border-dashed h-9"
            >
              <Plus className="w-4 h-4 mr-1.5" />
              添加文档链接
            </Button>

            <DialogFooter>
              <Button variant="outline" onClick={closeDocLinksDialog} disabled={savingDocLinks}>
                取消
              </Button>
              <Button
                onClick={saveDocLinks}
                disabled={savingDocLinks}
                className="bg-primary hover:bg-primary/90 text-primary-foreground"
              >
                {savingDocLinks ? '保存中...' : '保存'}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </AdminGuard>
  );
};

export default AdminPage;
