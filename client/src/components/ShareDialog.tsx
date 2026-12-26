import { useState } from 'react';
import { useForm, useFieldArray } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { toast } from 'sonner';
import { Plus, Trash2, CheckCircle, FileText, MessageSquareText } from 'lucide-react';
import { logger } from '@lark-apaas/client-toolkit/logger';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from './ui/dialog';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from './ui/form';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Button } from './ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';
import { cn } from '@/lib/utils';
import { contentApi } from '@/api';
import type { ContentCategory, SubmissionType } from '@shared/api.interface';

const submitTypeTabList: Array<{ value: SubmissionType; label: string; desc: string; icon: typeof FileText }> = [
  { value: 'document', label: '提交文档', desc: '已有文档或链接', icon: FileText },
  { value: 'interview', label: '留下方向待采访', desc: '我们来联系你', icon: MessageSquareText },
];

const docSchema = z.object({
  submitType: z.literal('document'),
  title: z.string().min(1, '请输入标题'),
  category: z.enum(['kol', 'customer', 'product', 'career', 'tutorial', 'other']),
  summary: z.string().min(1, '请输入简短说明'),
  contactName: z.string().optional(),
  contactInfo: z.string().optional(),
  coverUrl: z.string().optional(),
  socialLinks: z
    .array(
      z.object({
        platform: z.string(),
        url: z.string(),
      }),
    )
    .refine(
      (arr) =>
        arr.every((item) => {
          if (!item.platform && !item.url) return true;
          return item.platform && item.url && item.url.length > 0;
        }),
      { message: '请完善平台和链接' },
    ),
  docLinks: z
    .array(
      z.object({
        title: z.string(),
        url: z.string(),
      }),
    )
    .refine(
      (arr) =>
        arr.every((item) => {
          if (!item.title && !item.url) return true;
          return item.title && item.url && item.url.length > 0;
        }),
      { message: '请完善标题和链接' },
    ),
});

const interviewSchema = z.object({
  submitType: z.literal('interview'),
  title: z.string().min(1, '请填写实践方向'),
  category: z.enum(['kol', 'customer', 'product', 'career', 'tutorial', 'other']),
  summary: z.string().min(1, '请简要描述背景'),
  contactName: z.string().min(1, '请填写联系人'),
  contactInfo: z.string().min(1, '请填写联系方式'),
  interviewPreference: z.string().optional(),
});

const shareSchema = z.discriminatedUnion('submitType', [docSchema, interviewSchema]);

type ShareFormData = z.infer<typeof shareSchema>;

interface ShareDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const defaultValues: ShareFormData = {
  submitType: 'document',
  title: '',
  category: 'other',
  summary: '',
  contactName: '',
  contactInfo: '',
  coverUrl: '',
  socialLinks: [{ platform: '', url: '' }],
  docLinks: [{ title: '', url: '' }],
};

const ShareDialog = ({ open, onOpenChange }: ShareDialogProps) => {
  const [submitted, setSubmitted] = useState(false);
  const form = useForm<ShareFormData>({
    resolver: zodResolver(shareSchema),
    defaultValues,
  });

  const submitType = form.watch('submitType');

  const {
    fields: socialFields,
    append: appendSocial,
    remove: removeSocial,
  } = useFieldArray({
    control: form.control,
    name: 'socialLinks' as any,
  });

  const {
    fields: docFields,
    append: appendDoc,
    remove: removeDoc,
  } = useFieldArray({
    control: form.control,
    name: 'docLinks' as any,
  });

  const handleTabChange = (type: SubmissionType) => {
    if (type === submitType) return;
    form.reset({
      ...defaultValues,
      submitType: type,
      category: form.getValues('category'),
    } as ShareFormData);
    setSubmitted(false);
  };

  const handleClose = () => {
    form.reset(defaultValues);
    setSubmitted(false);
    onOpenChange(false);
  };

  const onSubmit = async (data: ShareFormData) => {
    try {
      const base = {
        submitType: data.submitType,
        title: data.title.trim(),
        category: data.category as ContentCategory,
        summary: data.summary.trim(),
      };
      const contact = {
        contactName: data.contactName?.trim() || '',
        contactInfo: data.contactInfo?.trim() || '',
      };
      const payload =
        data.submitType === 'document'
          ? {
              ...base,
              coverUrl: data.coverUrl || '',
              socialLinks: data.socialLinks.filter((l) => l.platform && l.url),
              docLinks: data.docLinks.filter((l) => l.title && l.url),
              ...contact,
              interviewPreference: '',
            }
          : {
              ...base,
              coverUrl: '',
              socialLinks: [],
              docLinks: [],
              ...contact,
              interviewPreference: data.interviewPreference?.trim() || '',
            };
      await contentApi.submitContent(payload);
      setSubmitted(true);
      toast.success('提交成功，感谢你的分享！');
    } catch (err: unknown) {
      logger.error('提交失败', err);
      const message =
        (err as any)?.response?.data?.error?.message || '提交失败，请稍后重试';
      toast.error(message);
    }
  };

  const successTitle =
    submitType === 'document' ? '提交成功' : '已收到你的方向';
  const successDesc =
    submitType === 'document'
      ? '我们已收到你的分享，维护者会尽快审核处理。'
      : '感谢分享，团队会尽快与你联系，沟通采访安排。';

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>分享内容与实践</DialogTitle>
          <DialogDescription>
            你可以直接提交已有文档，也可以留下一个值得分享的实践方向，我们来采访你。
          </DialogDescription>
        </DialogHeader>

        {submitted ? (
          <div className="flex flex-col items-center py-8 gap-4">
            <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center">
              <CheckCircle className="w-8 h-8 text-green-600" />
            </div>
            <div className="text-center">
              <p className="font-semibold text-slate-900">{successTitle}</p>
              <p className="text-sm text-slate-500 mt-1">{successDesc}</p>
            </div>
            <Button onClick={handleClose} className="mt-2">
              完成
            </Button>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-2 gap-3 p-1 bg-slate-100/60 rounded-xl">
              {submitTypeTabList.map((tab) => {
                const Icon = tab.icon;
                const active = tab.value === submitType;
                return (
                  <button
                    key={tab.value}
                    type="button"
                    onClick={() => handleTabChange(tab.value)}
                    className={cn(
                      'flex items-center gap-3 px-4 py-3 rounded-lg transition-all text-left',
                      active
                        ? 'bg-white shadow-sm text-slate-900'
                        : 'text-slate-500 hover:text-slate-700',
                    )}
                  >
                    <div
                      className={cn(
                        'w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0',
                        active ? 'bg-primary/10 text-primary' : 'bg-slate-200/70 text-slate-500',
                      )}
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-sm font-medium">{tab.label}</div>
                      <div className="text-xs text-slate-400">{tab.desc}</div>
                    </div>
                  </button>
                );
              })}
            </div>

            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
                <FormField
                  control={form.control}
                  name="title"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>
                        {submitType === 'document' ? '标题' : '实践方向'}
                        <span aria-hidden="true" className="text-destructive"> *</span>
                      </FormLabel>
                      <FormControl>
                        <Input
                          placeholder={
                            submitType === 'document'
                              ? '请输入内容标题'
                              : '一句话概括想分享的方向'
                          }
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="category"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>
                        分类<span aria-hidden="true" className="text-destructive"> *</span>
                      </FormLabel>
                      <Select value={field.value} onValueChange={field.onChange}>
                        <FormControl>
                          <SelectTrigger className="w-full">
                            <SelectValue placeholder="请选择分类" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="kol">KOL 分享</SelectItem>
                          <SelectItem value="customer">客户用例</SelectItem>
                          <SelectItem value="product">产品更新</SelectItem>
                          <SelectItem value="career">职业用法</SelectItem>
                          <SelectItem value="tutorial">使用教程</SelectItem>
                          <SelectItem value="other">其他</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="summary"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>
                        {submitType === 'document' ? '简短说明' : '背景简介'}
                        <span aria-hidden="true" className="text-destructive"> *</span>
                      </FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder={
                            submitType === 'document'
                              ? '一句话介绍这条内容的核心看点'
                              : '简单说一下这个实践的场景和价值'
                          }
                          className="min-h-[80px]"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {submitType === 'document' && (
                  <>
                    <FormField
                      control={form.control}
                      name="coverUrl"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>封面图片链接（可选）</FormLabel>
                          <FormControl>
                            <Input placeholder="https://..." {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <FormLabel className="text-sm font-medium">社媒链接（可选）</FormLabel>
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={() => appendSocial({ platform: '', url: '' } as any)}
                          className="h-7 text-xs"
                        >
                          <Plus className="w-3.5 h-3.5" />
                          添加
                        </Button>
                      </div>
                      <div className="space-y-3">
                        {socialFields.map((field, index) => (
                          <div key={field.id} className="flex gap-2 items-start">
                            <div className="flex-1">
                              <FormField
                                control={form.control}
                                name={`socialLinks.${index}.platform` as any}
                                render={({ field: pf }) => (
                                  <FormItem>
                                    <Select onValueChange={pf.onChange} defaultValue={pf.value || undefined}>
                                      <FormControl>
                                        <SelectTrigger>
                                          <SelectValue placeholder="平台" />
                                        </SelectTrigger>
                                      </FormControl>
                                      <SelectContent>
                                        {['抖音', '小红书', '微信公众号', '视频号', 'B站', '微博', '其他'].map((p) => (
                                          <SelectItem key={p} value={p}>{p}</SelectItem>
                                        ))}
                                      </SelectContent>
                                    </Select>
                                    <FormMessage />
                                  </FormItem>
                                )}
                              />
                            </div>
                            <div className="flex-1">
                              <FormField
                                control={form.control}
                                name={`socialLinks.${index}.url` as any}
                                render={({ field: uf }) => (
                                  <FormItem>
                                    <FormControl>
                                      <Input placeholder="链接地址" {...uf} />
                                    </FormControl>
                                    <FormMessage />
                                  </FormItem>
                                )}
                              />
                            </div>
                            {socialFields.length > 1 && (
                              <Button
                                type="button"
                                variant="ghost"
                                size="icon"
                                onClick={() => removeSocial(index)}
                                className="h-9 w-9 flex-shrink-0 text-slate-400 hover:text-destructive"
                                aria-label="删除社媒链接"
                              >
                                <Trash2 className="w-4 h-4" />
                              </Button>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>

                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <FormLabel className="text-sm font-medium">相关文档链接（可选）</FormLabel>
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={() => appendDoc({ title: '', url: '' } as any)}
                          className="h-7 text-xs"
                        >
                          <Plus className="w-3.5 h-3.5" />
                          添加
                        </Button>
                      </div>
                      <div className="space-y-3">
                        {docFields.map((field, index) => (
                          <div key={field.id} className="flex gap-2 items-start">
                            <div className="flex-1">
                              <FormField
                                control={form.control}
                                name={`docLinks.${index}.title` as any}
                                render={({ field: tf }) => (
                                  <FormItem>
                                    <FormControl>
                                      <Input placeholder="文档标题" {...tf} />
                                    </FormControl>
                                    <FormMessage />
                                  </FormItem>
                                )}
                              />
                            </div>
                            <div className="flex-1">
                              <FormField
                                control={form.control}
                                name={`docLinks.${index}.url` as any}
                                render={({ field: uf }) => (
                                  <FormItem>
                                    <FormControl>
                                      <Input placeholder="文档链接" {...uf} />
                                    </FormControl>
                                    <FormMessage />
                                  </FormItem>
                                )}
                              />
                            </div>
                            {docFields.length > 1 && (
                              <Button
                                type="button"
                                variant="ghost"
                                size="icon"
                                onClick={() => removeDoc(index)}
                                className="h-9 w-9 flex-shrink-0 text-slate-400 hover:text-destructive"
                                aria-label="删除文档链接"
                              >
                                <Trash2 className="w-4 h-4" />
                              </Button>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  </>
                )}

                {submitType === 'interview' && (
                  <>
                    <FormField
                      control={form.control}
                      name="contactName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>
                            联系人<span aria-hidden="true" className="text-destructive"> *</span>
                          </FormLabel>
                          <FormControl>
                            <Input placeholder="你的姓名" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="contactInfo"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>
                            联系方式<span aria-hidden="true" className="text-destructive"> *</span>
                          </FormLabel>
                          <FormControl>
                            <Input placeholder="飞书 / 手机 / 邮箱" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="interviewPreference"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>方便采访的时间 / 备注</FormLabel>
                          <FormControl>
                            <Textarea
                              placeholder="比如工作日下午、周末都可以，或其他补充说明"
                              className="min-h-[80px]"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </>
                )}

                <DialogFooter className="pt-2">
                  <Button type="button" variant="outline" onClick={handleClose}>
                    取消
                  </Button>
                  <Button type="submit" disabled={form.formState.isSubmitting}>
                    {form.formState.isSubmitting ? '提交中...' : '提交分享'}
                  </Button>
                </DialogFooter>
              </form>
            </Form>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default ShareDialog;
