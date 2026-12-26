import { axiosForBackend } from '@lark-apaas/client-toolkit/utils/getAxiosForBackend';
import type {
  ContentCategory,
  ContentAdminUpdateRequest,
  ContentAdminUpdateResponse,
  ContentListResponse,
  LikeToggleResponse,
  SubmissionCreateRequest,
  SubmissionCreateResponse,
  MediaType,
} from '@shared/api.interface';

export async function fetchContentList(params: {
  category?: ContentCategory | 'all';
  keyword?: string;
  mediaType?: MediaType | 'all';
}): Promise<ContentListResponse> {
  const searchParams = new URLSearchParams();
  if (params.category) searchParams.set('category', params.category);
  if (params.keyword) searchParams.set('keyword', params.keyword);
  if (params.mediaType) searchParams.set('mediaType', params.mediaType);
  const qs = searchParams.toString();
  const { data } = await axiosForBackend.get(`/api/content${qs ? `?${qs}` : ''}`);
  return data;
}

export async function toggleLike(id: string): Promise<LikeToggleResponse> {
  const { data } = await axiosForBackend.patch(`/api/content/${id}/like`);
  return data;
}

export async function submitContent(
  payload: SubmissionCreateRequest,
): Promise<SubmissionCreateResponse> {
  const { data } = await axiosForBackend.post('/api/content/submissions', payload);
  return data;
}

export async function fetchAdminContentList(params: {
  keyword?: string;
  category?: ContentCategory | 'all';
} = {}): Promise<ContentListResponse> {
  const searchParams = new URLSearchParams();
  if (params.keyword) searchParams.set('keyword', params.keyword);
  if (params.category && params.category !== 'all')
    searchParams.set('category', params.category);
  const qs = searchParams.toString();
  const { data } = await axiosForBackend.get(
    `/api/content/admin${qs ? `?${qs}` : ''}`,
  );
  return data;
}

export async function adminUpdateContent(
  id: string,
  payload: ContentAdminUpdateRequest,
): Promise<ContentAdminUpdateResponse> {
  const { data } = await axiosForBackend.patch(
    `/api/content/admin/${id}`,
    payload,
  );
  return data;
}

export async function getAdminStatus(): Promise<{ isAdmin: boolean }> {
  try {
    const { data } = await axiosForBackend.get('/api/content/admin/me');
    return { isAdmin: Boolean(data?.isAdmin) };
  } catch {
    return { isAdmin: false };
  }
}
