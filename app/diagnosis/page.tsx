import type { Metadata } from "next";
import Container from "@/components/Container";
import Breadcrumbs from "@/components/Breadcrumbs";
import TroubleDiagnosis from "@/components/TroubleDiagnosis";

export const metadata: Metadata = {
  title: "困りごと診断｜3つの質問でおすすめの記事が分かります",
  description:
    "場所と困りごとと予算感、3つの質問に答えるだけで、いまの困りごとに合う記事を1本おすすめします。",
  alternates: { canonical: "/diagnosis" },
};

export default function DiagnosisPage() {
  return (
    <Container className="py-12">
      <Breadcrumbs items={[{ label: "ホーム", href: "/" }, { label: "困りごと診断" }]} />
      <h1 className="mt-4 font-display text-3xl text-ink">困りごと診断</h1>
      <p className="mt-3 max-w-xl font-body text-sm leading-relaxed text-ink-soft">
        記事が増えてきたので、探す代わりに答えるだけで行き着けるようにしました。
        3つの質問に答えると、いまの困りごとに合う記事を1本おすすめします。
      </p>
      <div className="mt-8 max-w-2xl">
        <TroubleDiagnosis />
      </div>
    </Container>
  );
}
