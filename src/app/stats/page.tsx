"use client";

import { useAuth } from "@/lib/auth-context";
import { useLinks } from "@/lib/queries";
import { ClicksBarChart } from "@/components/dashboard/ClicksBarChart";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Loader2, Lock, LogIn, ArrowLeft, BarChart3 } from "lucide-react";
import { useRouter } from "next/navigation";

export default function StatsPage() {
  const { user, loading: authLoading, login } = useAuth();
  const { data: links = [], isLoading: isLinksLoading } = useLinks(user?.uid);
  const router = useRouter();

  if (authLoading) {
    return (
      <div className="flex h-[calc(100vh-64px)] flex-col items-center justify-center gap-4">
        <Loader2 className="h-10 w-10 animate-spin text-primary" />
        <p className="text-lg font-medium text-muted-foreground">로딩 중...</p>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="flex h-[calc(100vh-64px)] flex-col items-center justify-center p-6 text-center">
        <Card className="max-w-md p-8 border-border shadow-sm flex flex-col items-center">
          <div className="mb-6 rounded-full bg-muted p-6 text-foreground">
            <Lock className="h-12 w-12" />
          </div>
          <h2 className="mb-3 text-2xl font-bold text-foreground">로그인이 필요한 서비스입니다</h2>
          <p className="mb-8 text-muted-foreground leading-relaxed">
            통계를 보려면 로그인이 필요합니다.
          </p>
          <Button size="lg" onClick={login} className="font-bold px-8 w-full">
            <LogIn className="mr-2 h-5 w-5" />
            Google로 로그인하기
          </Button>
        </Card>
      </div>
    );
  }

  const totalClicks = links.reduce((sum, link) => sum + (link.clickCount ?? 0), 0);

  return (
    <div className="min-h-screen p-4 md:p-8">
      <main className="mx-auto max-w-3xl space-y-6">
        <div className="flex items-center gap-3">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => router.back()}
            className="rounded-full"
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div>
            <h1 className="text-2xl font-extrabold text-foreground flex items-center gap-2">
              <BarChart3 className="h-6 w-6 text-primary" />
              클릭 통계
            </h1>
            <p className="text-sm text-muted-foreground mt-1">
              내 링크들이 얼마나 클릭됐는지 확인해보세요
            </p>
          </div>
        </div>

        <Card className="p-6 shadow-sm border-border">
          <p className="text-sm font-medium text-muted-foreground mb-1">총 클릭 수</p>
          <p className="text-4xl font-extrabold text-foreground">
            {totalClicks.toLocaleString()}
          </p>
        </Card>

        <Card className="p-6 shadow-sm border-border">
          <h3 className="text-lg font-bold mb-4 text-card-foreground">링크별 클릭 수</h3>
          {isLinksLoading ? (
            <div className="flex h-[300px] items-center justify-center">
              <Loader2 className="h-8 w-8 animate-spin text-primary/60" />
            </div>
          ) : (
            <ClicksBarChart links={links} />
          )}
        </Card>

        {links.length > 0 && (
          <Card className="p-6 shadow-sm border-border">
            <h3 className="text-lg font-bold mb-4 text-card-foreground">상세 내역</h3>
            <div className="space-y-2">
              {[...links]
                .sort((a, b) => (b.clickCount ?? 0) - (a.clickCount ?? 0))
                .map((link, index) => (
                  <div
                    key={link.id}
                    className="flex items-center justify-between py-2 border-b border-border last:border-b-0"
                  >
                    <div className="flex items-center gap-3 min-w-0 flex-1">
                      <span className="text-sm font-bold text-muted-foreground w-6">
                        {index + 1}
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="font-semibold text-foreground truncate">
                          {link.title}
                        </p>
                        <p className="text-xs text-muted-foreground truncate">
                          {link.url}
                        </p>
                      </div>
                    </div>
                    <span className="font-mono font-bold text-primary tabular-nums shrink-0">
                      {link.clickCount ?? 0}
                    </span>
                  </div>
                ))}
            </div>
          </Card>
        )}
      </main>
    </div>
  );
}
