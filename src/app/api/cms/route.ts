import { NextRequest, NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { readCmsData, writeCmsData } from '@/lib/cms-server';
import { DEFAULT_CMS_DATA } from '@/data/cms-defaults';
import type { CmsData } from '@/types/cms';

export const dynamic = 'force-dynamic';

function isAuthorized(request: NextRequest): boolean {
  const configured = process.env.ADMIN_PASSWORD;
  if (!configured) return true;
  const headerPass = request.headers.get('x-admin-password');
  const cookiePass = request.cookies.get('designium_admin_auth')?.value;
  return headerPass === configured || cookiePass === configured;
}

export async function GET() {
  const data = readCmsData();
  return NextResponse.json(data, {
    headers: {
      'Cache-Control': 'no-store, max-age=0',
    },
  });
}

export async function PUT(request: NextRequest) {
  if (!isAuthorized(request)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = (await request.json()) as Partial<CmsData> & { resetSection?: keyof CmsData | 'all' };
    const current = readCmsData();

    let updated: CmsData;
    if (body.resetSection === 'all') {
      updated = writeCmsData({ ...DEFAULT_CMS_DATA });
    } else if (body.resetSection) {
      updated = writeCmsData({
        ...current,
        [body.resetSection]: DEFAULT_CMS_DATA[body.resetSection],
      });
    } else {
      updated = writeCmsData({
        imageOverrides: body.imageOverrides ?? current.imageOverrides,
        projectOverrides: body.projectOverrides ?? current.projectOverrides,
        projects: body.projects ?? current.projects,
        pageMedia: body.pageMedia ?? current.pageMedia,
        team: body.team ?? current.team,
        reviews: body.reviews ?? current.reviews,
        blogs: body.blogs ?? current.blogs,
        faqs: body.faqs ?? current.faqs,
        updatedAt: new Date().toISOString(),
      });
    }

    try {
      revalidatePath('/', 'layout');
      revalidatePath('/design');
      revalidatePath('/construction');
      revalidatePath('/bim-solutions');
      revalidatePath('/about');
      revalidatePath('/blog');
    } catch {
      // Ignore revalidatePath errors outside standard request lifecycle
    }

    return NextResponse.json({ success: true, data: updated });
  } catch (error) {
    console.error('CMS update error:', error);
    return NextResponse.json({ error: 'Failed to save CMS changes' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  return PUT(request);
}
