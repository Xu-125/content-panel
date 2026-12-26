import { useState, useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import { Menu } from 'lucide-react';
import { Button } from './ui/button';
import logoMarkUrl from '@/assets/logos/doubaowork-logo-mark.png';
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from './ui/sheet';
import { Image } from '@client/src/components/ui/image';

const Layout = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const APP_TITLE = '豆包工作 · 对外传播案例';

    const applyBranding = () => {
      if (document.title !== APP_TITLE) {
        document.title = APP_TITLE;
      }
      const iconLinks = document.querySelectorAll(
        "link[rel='icon'], link[rel='shortcut icon'], link[rel~='icon']",
      );
      let hasCorrect = false;
      iconLinks.forEach((link) => {
        const el = link as HTMLLinkElement;
        if (el.href.includes('doubaowork-logo-mark') || el.href.includes('favicon.png')) {
          hasCorrect = true;
        } else {
          el.remove();
        }
      });
      if (!hasCorrect) {
        const link = document.createElement('link');
        link.rel = 'icon';
        link.type = 'image/png';
        link.href = logoMarkUrl;
        document.head.appendChild(link);
      }

      const appleTouchIcons = document.querySelectorAll("link[rel='apple-touch-icon']");
      let hasApple = false;
      appleTouchIcons.forEach((link) => {
        const el = link as HTMLLinkElement;
        if (el.href.includes('doubaowork-logo-mark')) {
          hasApple = true;
        } else {
          el.remove();
        }
      });
      if (!hasApple) {
        const link = document.createElement('link');
        link.rel = 'apple-touch-icon';
        link.type = 'image/png';
        link.href = logoMarkUrl;
        document.head.appendChild(link);
      }
    };

    applyBranding();

    const observer = new MutationObserver(() => {
      applyBranding();
    });
    observer.observe(document.head, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ['href', 'content'],
    });

    const titleObserver = new MutationObserver(() => {
      if (document.title !== APP_TITLE) {
        document.title = APP_TITLE;
      }
    });
    const titleEl = document.querySelector('title');
    if (titleEl) {
      titleObserver.observe(titleEl, { childList: true, characterData: true, subtree: true });
    }

    const timer = setTimeout(applyBranding, 500);

    return () => {
      observer.disconnect();
      titleObserver.disconnect();
      clearTimeout(timer);
    };
  }, []);

  return (
    <div className="flex min-h-screen bg-background">
      <aside className="hidden md:flex md:w-64 md:flex-col md:fixed md:inset-y-0 bg-sidebar border-r border-sidebar-border z-20">
        <Sidebar onNavigate={() => setMobileOpen(false)} />
      </aside>

      <div className="md:pl-64 flex-1 flex flex-col min-w-0">
        <header className="md:hidden sticky top-0 z-10 bg-sidebar border-b border-sidebar-border px-4 py-2.5 flex items-center gap-3">
          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" aria-label="打开导航" className="hover:bg-accent">
                <Menu className="w-5 h-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-64 p-0 border-r border-border">
              <Sidebar onNavigate={() => setMobileOpen(false)} />
            </SheetContent>
          </Sheet>
          <div className="flex flex-col flex-1 min-w-0">
            <span className="font-bold text-sm text-foreground leading-tight tracking-tight">
              豆包工作
            </span>
            <span className="text-[11px] text-muted-foreground leading-tight">对外传播案例</span>
          </div>
          <Image src={logoMarkUrl} alt="" className="w-8 h-8" />
        </header>

        <main className="flex-1">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default Layout;
