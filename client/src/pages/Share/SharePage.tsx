import { useRef, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  ArrowLeft,
  Upload,
  FileText,
  MessageSquareText,
  CheckCircle,
  Loader2,
  X,
  Link as LinkIcon,
} from 'lucide-react';
import { logger } from '@lark-apaas/client-toolkit/logger';
import { getDataloom } from '@lark-apaas/client-toolkit/dataloom';
import { getDefaultBucketId } from '@lark-apaas/client-toolkit/tools/storage';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { cn } from '@/lib/utils';
import { contentApi } from '@/api';
import type { SubmissionType } from '@shared/api.interface';

const modeList: Array<{
  value: SubmissionType;
  label: string;
  desc: string;
  icon: typeof FileText;
}> = [
  { value: 'document', label: '发一个文档', desc: '上传或粘贴链接', icon: FileText },
  { value: 'interview', label: '说一句想分享的实践', desc: '我们来联系你', icon: MessageSquareText },
];

const SharePage = () => {
  const navigate = useNavigate();
  const [mode, setMode] = useState<SubmissionType>('document');
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const [docUrl, setDocUrl] = useState('');
  const [practiceText, setPracticeText] = useState('');
  const [docContact, setDocContact] = useState('');
  const [interviewContact, setInterviewContact] = useState('');

  const fileInputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [uploadedUrl, setUploadedUrl] = useState('');
  const [uploadedName, setUploadedName] = useState('');

  const handleModeChange = (next: SubmissionType) => {
    if (next === mode) return;
    setMode(next);
    setSubmitted(false);
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const dataloom = await getDataloom();
      const { data, error } = await dataloom
        .storage
        .from(getDefaultBucketId())
        .uploadFile(file);
      if (error || !data) {
        throw new Error(error?.message || '上传失败');
      }
      setUploadedUrl(data.download_url);
      setUploadedName(file.name);
      toast.success('文档上传成功');
    } catch (err: unknown) {
      logger.error('文档上传失败', err);
      toast.error('上传失败，请稍后重试');
    } finally {
      setUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const clearUpload = () => {
    setUploadedUrl('');
    setUploadedName('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;

    if (mode === 'document' && !docUrl.trim() && !uploadedUrl) {
      toast.error('请上传文档或粘贴文档链接');
      return;
    }
    if (mode === 'interview' && !practiceText.trim()) {
      toast.error('请填写想分享的实践');
      return;
    }

    setSubmitting(true);
    try {
      await contentApi.submitContent({
        submitType: mode,
        docUrl: docUrl.trim() || undefined,
        docUploadUrl: uploadedUrl || undefined,
        practiceText: practiceText.trim() || undefined,
        contactInfo:
          (mode === 'document' ? docContact : interviewContact).trim() || undefined,
      });
      setSubmitted(true);
    } catch (err: unknown) {
      logger.error('提交失败', err);
      const message =
        (err as any)?.response?.data?.error?.message || '提交失败，请稍后重试';
      toast.error(message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-lg mx-auto px-4 md:px-8 py-6 md:py-10">
        <Button
          variant="ghost"
          size="sm"
          className="mb-5 -ml-2 text-muted-foreground hover:text-foreground hover:bg-accent"
          onClick={() => navigate('/')}
        >
          <ArrowLeft className="w-4 h-4 mr-1.5" />
          返回内容库
        </Button>

        <div className="bg-card rounded-xl border border-border shadow-sm p-6 md:p-8 rise">
          <div className="mb-6">
            <h1 className="section-heading text-2xl text-foreground">分享内容与实践</h1>
            <p className="text-sm text-muted-foreground mt-2">
              发一个文档，或者说一句你想分享的实践，我们来联系你。
            </p>
          </div>

          {submitted ? (
            <div className="flex flex-col items-center py-12 gap-4">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                <CheckCircle className="w-8 h-8 text-primary" />
              </div>
              <div className="text-center">
                <p className="font-semibold text-foreground text-lg">收到，我们会联系你。</p>
              </div>
              <Link to="/" className="mt-2">
                <Button variant="outline">返回内容库</Button>
              </Link>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-6">
                {modeList.map((item) => {
                  const Icon = item.icon;
                  const active = item.value === mode;
                  return (
                    <button
                      key={item.value}
                      type="button"
                      onClick={() => handleModeChange(item.value)}
                      className={cn(
                        'flex items-center gap-3 px-4 py-3 rounded-lg transition-all text-left border',
                        active
                          ? 'bg-primary/5 border-primary/30 text-foreground shadow-sm'
                          : 'bg-card border-border text-muted-foreground hover:border-primary/30 hover:text-foreground',
                      )}
                    >
                      <div
                        className={cn(
                          'w-9 h-9 rounded-md flex items-center justify-center flex-shrink-0',
                          active
                            ? 'bg-primary text-primary-foreground'
                            : 'bg-muted text-muted-foreground',
                        )}
                      >
                        <Icon className="w-4.5 h-4.5" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-sm font-medium">{item.label}</div>
                        <div className="text-xs text-muted-foreground mt-0.5">
                          {item.desc}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                {mode === 'document' && (
                  <>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-foreground">
                        文档
                      </label>

                      <div
                        className={cn(
                          'border-2 border-dashed rounded-lg p-6 text-center transition-all',
                          uploadedUrl
                            ? 'border-primary/40 bg-primary/5'
                            : 'border-border hover:border-primary/30 bg-muted/20',
                        )}
                      >
                        {uploadedUrl ? (
                          <div className="flex items-center justify-between gap-3">
                            <div className="flex items-center gap-3 min-w-0">
                              <div className="w-10 h-10 rounded-md bg-primary/10 flex items-center justify-center flex-shrink-0">
                                <FileText className="w-5 h-5 text-primary" />
                              </div>
                              <span className="text-sm text-foreground truncate">
                                {uploadedName}
                              </span>
                            </div>
                            <Button
                              type="button"
                              variant="ghost"
                              size="icon"
                              onClick={clearUpload}
                              className="h-8 w-8 text-muted-foreground hover:text-foreground flex-shrink-0"
                              aria-label="移除文件"
                            >
                              <X className="w-4 h-4" />
                            </Button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => fileInputRef.current?.click()}
                            disabled={uploading}
                            className="w-full flex flex-col items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
                          >
                            {uploading ? (
                              <Loader2 className="w-6 h-6 animate-spin" />
                            ) : (
                              <Upload className="w-6 h-6" />
                            )}
                            <span className="text-sm font-medium">
                              {uploading ? '上传中...' : '点击上传文档'}
                            </span>
                            <span className="text-xs text-muted-foreground">
                              或在下方粘贴链接
                            </span>
                          </button>
                        )}
                      </div>

                      <input
                        ref={fileInputRef}
                        type="file"
                        onChange={handleFileUpload}
                        className="hidden"
                      />

                      {!uploadedUrl && (
                        <div className="flex items-center gap-3">
                          <span className="text-xs text-muted-foreground flex-shrink-0">
                            或
                          </span>
                          <div className="flex-1 relative">
                            <LinkIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                            <Input
                              type="url"
                              placeholder="粘贴文档链接"
                              value={docUrl}
                              onChange={(e) => setDocUrl(e.target.value)}
                              className="pl-9"
                            />
                          </div>
                        </div>
                      )}
                    </div>

                    <div>
                      <label className="text-sm font-medium text-foreground">
                        怎么联系你？
                      </label>
                      <Input
                        placeholder="飞书 / 手机 / 邮箱（选填）"
                        value={docContact}
                        onChange={(e) => setDocContact(e.target.value)}
                        className="mt-2"
                      />
                    </div>
                  </>
                )}

                {mode === 'interview' && (
                  <>
                    <div>
                      <label className="text-sm font-medium text-foreground">
                        分享的实践
                      </label>
                      <Textarea
                        placeholder="用一句话说说你想分享的实践"
                        value={practiceText}
                        onChange={(e) => setPracticeText(e.target.value)}
                        className="mt-2 min-h-[120px] resize-none"
                      />
                    </div>

                    <div>
                      <label className="text-sm font-medium text-foreground">
                        怎么联系你？我们来采访你
                      </label>
                      <Input
                        placeholder="飞书 / 手机 / 邮箱"
                        value={interviewContact}
                        onChange={(e) => setInterviewContact(e.target.value)}
                        className="mt-2"
                      />
                    </div>
                  </>
                )}

                <Button
                  type="submit"
                  className="w-full h-10 bg-foreground hover:bg-foreground/90 text-background shadow-sm"
                  disabled={submitting || uploading}
                >
                  {submitting ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      提交中...
                    </>
                  ) : mode === 'document' ? (
                    '提交文档'
                  ) : (
                    '告诉我们'
                  )}
                </Button>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default SharePage;
