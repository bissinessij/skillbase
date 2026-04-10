"use client";
import { useState, useEffect } from "react";

const C = {
  navy: "#0c1929", accent: "#3b82f6", accentDark: "#1d4ed8", green: "#22c55e",
  g50: "#f8fafc", g100: "#f1f5f9", g200: "#e2e8f0", g400: "#94a3b8", g600: "#475569", g900: "#0f172a",
};

const Section = ({ children, bg, id, style }: any) => (
  <div id={id} style={{ padding: "80px 20px", background: bg || "transparent", ...style }}>
    <div style={{ maxWidth: 900, margin: "0 auto" }}>{children}</div>
  </div>
);

const SectionTitle = ({ sub, title, desc, light }: any) => (
  <div style={{ textAlign: "center", marginBottom: 48 }}>
    {sub && <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.15em", color: C.accent, marginBottom: 8 }}>{sub}</div>}
    <h2 style={{ fontSize: 28, fontWeight: 800, color: light ? "#fff" : C.g900, lineHeight: 1.3, margin: "0 0 12px" }}>{title}</h2>
    {desc && <p style={{ fontSize: 15, color: light ? "rgba(255,255,255,0.6)" : C.g600, maxWidth: 560, margin: "0 auto", lineHeight: 1.7 }}>{desc}</p>}
  </div>
);

const FeatureCard = ({ icon, title, desc }: any) => (
  <div style={{ background: "#fff", borderRadius: 16, padding: "32px 28px", border: "1px solid #e8ecf2", transition: "box-shadow 0.3s, transform 0.3s" }}
    onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.boxShadow = "0 8px 30px rgba(0,0,0,0.08)"; (e.currentTarget as HTMLDivElement).style.transform = "translateY(-4px)"; }}
    onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.boxShadow = "none"; (e.currentTarget as HTMLDivElement).style.transform = "translateY(0)"; }}>
    <div style={{ width: 48, height: 48, borderRadius: 12, background: `linear-gradient(135deg, ${C.accent} 0%, ${C.accentDark} 100%)`, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 16, fontSize: 22 }}>{icon}</div>
    <h3 style={{ fontSize: 17, fontWeight: 700, color: C.g900, margin: "0 0 8px" }}>{title}</h3>
    <p style={{ fontSize: 14, color: C.g600, lineHeight: 1.7, margin: 0 }}>{desc}</p>
  </div>
);

const PricingCard = ({ name, price, unit, features, popular }: any) => (
  <div style={{ background: popular ? `linear-gradient(135deg, ${C.navy} 0%, #1e3a5f 100%)` : "#fff", borderRadius: 20, padding: "36px 28px", border: popular ? `2px solid ${C.accent}` : "1px solid #e8ecf2", position: "relative", flex: 1, minWidth: 220 }}>
    {popular && <div style={{ position: "absolute", top: -12, left: "50%", transform: "translateX(-50%)", background: C.accent, color: "#fff", fontSize: 11, fontWeight: 700, padding: "4px 16px", borderRadius: 20 }}>人気</div>}
    <div style={{ fontSize: 14, fontWeight: 600, color: popular ? "rgba(255,255,255,0.7)" : C.g600, marginBottom: 8 }}>{name}</div>
    <div style={{ display: "flex", alignItems: "baseline", gap: 4, marginBottom: 4 }}>
      <span style={{ fontSize: 36, fontWeight: 800, color: popular ? "#fff" : C.g900 }}>{price}</span>
      {unit && <span style={{ fontSize: 14, color: popular ? "rgba(255,255,255,0.5)" : C.g400 }}>{unit}</span>}
    </div>
    <div style={{ borderTop: `1px solid ${popular ? "rgba(255,255,255,0.1)" : "#eee"}`, margin: "16px 0", paddingTop: 16 }}>
      {features.map((f: string, i: number) => (
        <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 8, marginBottom: 10, fontSize: 13, color: popular ? "rgba(255,255,255,0.8)" : C.g600, lineHeight: 1.5 }}>
          <span style={{ color: C.green, fontSize: 15, flexShrink: 0, marginTop: 1 }}>✓</span>{f}
        </div>
      ))}
    </div>
  </div>
);

const DashMockup = () => {
  const engineers = [
    { name: "山田 太郎", dept: "インフラ部", status: "稼働中", sc: "#22c55e", skills: ["AWS","Terraform","Docker"] },
    { name: "佐藤 花子", dept: "開発部", status: "待機中", sc: "#f59e0b", skills: ["Java","Spring","Oracle"] },
    { name: "鈴木 一郎", dept: "インフラ部", status: "稼働中", sc: "#22c55e", skills: ["Azure","VMware","AD"] },
  ];
  return (
    <div style={{ background: "#fff", borderRadius: 12, padding: 16, boxShadow: "0 4px 24px rgba(0,0,0,0.06)", border: "1px solid #e8ecf2" }}>
      <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>
        {[{l:"全体",v:"48"},{l:"稼働中",v:"35"},{l:"待機中",v:"8"}].map(c=>(
          <div key={c.l} style={{ background:"#f8f9fb", borderRadius:8, padding:"8px 14px", flex:1 }}>
            <div style={{ fontSize:9, color:"#888" }}>{c.l}</div>
            <div style={{ fontSize:20, fontWeight:800, color:"#1a2a3a" }}>{c.v}</div>
          </div>
        ))}
      </div>
      <div style={{ display:"flex", gap:6, marginBottom:10 }}>
        <div style={{ flex:1, background:"#f5f5f5", borderRadius:6, padding:"6px 10px", fontSize:11, color:"#999" }}>スキル・名前で検索...</div>
        <div style={{ background:"#1a3a5c", color:"#fff", borderRadius:6, padding:"6px 12px", fontSize:11, fontWeight:600 }}>+ 追加</div>
      </div>
      {engineers.map((e,i)=>(
        <div key={i} style={{ padding:"10px 0", borderTop:i>0?"1px solid #f0f0f0":"none", display:"flex", justifyContent:"space-between", alignItems:"center" }}>
          <div style={{ display:"flex", alignItems:"center", gap:8 }}>
            <div style={{ width:28, height:28, borderRadius:"50%", background:"#1a3a5c", color:"#fff", fontSize:10, fontWeight:700, display:"flex", alignItems:"center", justifyContent:"center" }}>{e.name[0]}</div>
            <div><div style={{ fontSize:12, fontWeight:600 }}>{e.name}</div><div style={{ fontSize:10, color:"#999" }}>{e.dept}</div></div>
          </div>
          <div style={{ display:"flex", alignItems:"center", gap:6 }}>
            <div style={{ display:"flex", gap:3 }}>{e.skills.map(s=><span key={s} style={{ fontSize:9, padding:"1px 6px", borderRadius:3, background:"#f0f2f5", color:"#555" }}>{s}</span>)}</div>
            <span style={{ fontSize:10, fontWeight:600, padding:"2px 8px", borderRadius:10, background:e.sc+"20", color:e.sc }}>{e.status}</span>
          </div>
        </div>
      ))}
    </div>
  );
};

const FinanceMockup = () => {
  const bars = [32,38,35,42,45,40,44,48,46,50,48,52];
  const costs = [22,25,24,28,29,28,30,32,31,33,32,34];
  return (
    <div style={{ background:"#fff", borderRadius:12, padding:16, boxShadow:"0 4px 24px rgba(0,0,0,0.06)", border:"1px solid #e8ecf2" }}>
      <div style={{ display:"flex", gap:8, marginBottom:12 }}>
        {[{l:"月次売上",v:"486万"},{l:"月次利益",v:"168万"},{l:"利益率",v:"34%"}].map(c=>(
          <div key={c.l} style={{ background:"#f8f9fb", borderRadius:8, padding:"8px 14px", flex:1 }}>
            <div style={{ fontSize:9, color:"#888" }}>{c.l}</div>
            <div style={{ fontSize:18, fontWeight:800, color:"#1a2a3a" }}>{c.v}</div>
          </div>
        ))}
      </div>
      <div style={{ display:"flex", alignItems:"flex-end", gap:4, height:100, padding:"0 4px" }}>
        {bars.map((b,i)=>(
          <div key={i} style={{ flex:1, display:"flex", flexDirection:"column", alignItems:"center" }}>
            <div style={{ width:"100%", display:"flex", flexDirection:"column", justifyContent:"flex-end", height:100 }}>
              <div style={{ width:"100%", height:`${(b/55)*100}%`, background:i>=9?"rgba(59,130,246,0.3)":"#3b82f6", borderRadius:"3px 3px 0 0", position:"relative" }}>
                <div style={{ position:"absolute", bottom:0, width:"100%", height:`${(costs[i]/b)*100}%`, background:i>=9?"rgba(239,68,68,0.2)":"rgba(239,68,68,0.5)" }}/>
              </div>
            </div>
            <div style={{ fontSize:7, color:"#bbb", marginTop:2 }}>{i+1}月</div>
          </div>
        ))}
      </div>
      <div style={{ display:"flex", gap:12, justifyContent:"center", marginTop:8 }}>
        {[{l:"売上",c:"#3b82f6"},{l:"原価",c:"rgba(239,68,68,0.5)"},{l:"予測",c:"rgba(59,130,246,0.3)"}].map(x=>(
          <div key={x.l} style={{ display:"flex", alignItems:"center", gap:4, fontSize:9, color:"#888" }}><span style={{ width:8, height:8, borderRadius:2, background:x.c }}/>{x.l}</div>
        ))}
      </div>
    </div>
  );
};

export default function Home() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const h = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", h, { passive: true });
    return () => window.removeEventListener("scroll", h);
  }, []);

  const handleSubmit = async () => {
    if (!email.includes("@")) return;
    try {
      await fetch("/api/register", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email }) });
    } catch {}
    setSubmitted(true);
  };

  return (
    <div style={{ color: C.g900, overflowX: "hidden" }}>
      <nav style={{ position:"fixed", top:0, left:0, right:0, zIndex:50, background:scrollY>40?"rgba(12,25,41,0.95)":"transparent", backdropFilter:scrollY>40?"blur(12px)":"none", transition:"all 0.3s", padding:"0 20px" }}>
        <div style={{ maxWidth:900, margin:"0 auto", display:"flex", justifyContent:"space-between", alignItems:"center", height:56 }}>
          <div style={{ fontSize:18, fontWeight:800, color:"#fff" }}>SkillBase</div>
          <a href="#register" style={{ background:C.accent, color:"#fff", padding:"8px 20px", borderRadius:8, fontSize:13, fontWeight:600 }}>事前登録</a>
        </div>
      </nav>

      <div style={{ background:`linear-gradient(165deg, ${C.navy} 0%, #162d50 50%, #1a3a5c 100%)`, padding:"120px 20px 80px", position:"relative", overflow:"hidden" }}>
        <div style={{ position:"absolute", top:"20%", right:"-5%", width:400, height:400, background:"radial-gradient(circle, rgba(59,130,246,0.12) 0%, transparent 70%)", borderRadius:"50%" }}/>
        <div style={{ maxWidth:900, margin:"0 auto", position:"relative" }}>
          <div style={{ display:"flex", gap:48, alignItems:"center", flexWrap:"wrap" }}>
            <div style={{ flex:1, minWidth:280 }}>
              <div style={{ display:"inline-block", background:"rgba(59,130,246,0.15)", borderRadius:20, padding:"6px 16px", marginBottom:20 }}>
                <span style={{ fontSize:12, fontWeight:600, color:C.accent }}>SES企業専用ツール</span>
              </div>
              <h1 style={{ fontSize:34, fontWeight:900, color:"#fff", lineHeight:1.25, margin:"0 0 20px" }}>エンジニア情報、<br/>まだExcelで<br/>管理していませんか？</h1>
              <p style={{ fontSize:15, color:"rgba(255,255,255,0.6)", lineHeight:1.8, margin:"0 0 32px" }}>SkillBaseは、SES企業の営業チームがエンジニアのスキル・稼働状況・収益を一画面で把握できるデータベースです。案件マッチングのスピードが変わります。</p>
              <a href="#register" style={{ display:"inline-block", background:C.accent, color:"#fff", padding:"14px 36px", borderRadius:12, fontSize:15, fontWeight:700, boxShadow:"0 4px 20px rgba(59,130,246,0.35)" }}>無料で事前登録する →</a>
            </div>
            <div style={{ flex:1, minWidth:280 }}><DashMockup/></div>
          </div>
        </div>
      </div>

      <Section bg={C.g50}>
        <SectionTitle sub="課題" title="SES営業が直面する3つの問題"/>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit, minmax(240px, 1fr))", gap:20 }}>
          {[
            { icon:"😰", title:"「Java経験者いる？」に即答できない", desc:"営業が自分の担当エンジニアしか把握しておらず、案件が来てもマッチするエンジニアを探すのに数時間〜数日かかる。" },
            { icon:"📊", title:"スキル情報がExcelに散在", desc:"各営業が個別にExcelやスプレッドシートで管理。最新情報がどこにあるかわからず、二重管理が常態化。" },
            { icon:"💸", title:"稼働率・利益率が見えない", desc:"待機エンジニアのコストや部署別の利益率がリアルタイムで把握できず、経営判断が遅れる。" },
          ].map((p,i)=>(
            <div key={i} style={{ background:"#fff", borderRadius:16, padding:"32px 24px", border:"1px solid #e8ecf2", textAlign:"center" }}>
              <div style={{ fontSize:36, marginBottom:16 }}>{p.icon}</div>
              <h3 style={{ fontSize:16, fontWeight:700, color:C.g900, margin:"0 0 10px", lineHeight:1.4 }}>{p.title}</h3>
              <p style={{ fontSize:13, color:C.g600, lineHeight:1.7, margin:0 }}>{p.desc}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section bg="#fff">
        <SectionTitle sub="機能" title="SkillBaseが解決します" desc="エンジニア情報の一元管理から収益の可視化まで、SES営業に必要な機能をひとつに。"/>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit, minmax(240px, 1fr))", gap:20 }}>
          <FeatureCard icon="🔍" title="スキル検索・フィルタ" desc="スキル名・最寄駅・業界・資格で瞬時に検索。「AWS経験者で待機中」が3秒で見つかる。"/>
          <FeatureCard icon="👥" title="エンジニアDB" desc="全エンジニアのスキル・経歴・稼働状況を一画面で把握。情報は営業チーム全員で共有。"/>
          <FeatureCard icon="📈" title="収益ダッシュボード" desc="売上・原価・利益を月次で可視化。部署別・個人別の利益率ランキングも自動生成。"/>
          <FeatureCard icon="📄" title="スキルシート自動出力" desc="ワンクリックでSES標準フォーマットのExcelスキルシートを自動生成。"/>
          <FeatureCard icon="⚙️" title="フルカスタマイズ" desc="部署名・ステータス・表示フィールドをすべて自社仕様に変更可能。"/>
          <FeatureCard icon="🔮" title="将来予測" desc="契約終了日と配置実績から将来の売上・コストを自動予測。"/>
        </div>
      </Section>

      <Section bg={C.navy}>
        <SectionTitle sub="プレビュー" title="収益が一目でわかるダッシュボード" desc="過去の実績から将来の予測まで。部署別・個人別の利益率も自動で可視化。" light/>
        <div style={{ maxWidth:500, margin:"0 auto" }}><FinanceMockup/></div>
      </Section>

      <Section bg={C.g50} id="pricing">
        <SectionTitle sub="料金" title="シンプルな料金プラン" desc="エンジニア登録数に応じた月額制。すべてのプランで全機能が使えます。"/>
        <div style={{ display:"flex", gap:16, flexWrap:"wrap", justifyContent:"center" }}>
          <PricingCard name="スタータ" price="¥4,980" unit="/ 月" features={["エンジニア30名まで","営業アカウント3名","スキルシート出力","収益ダッシュボード","メールサポート"]}/>
          <PricingCard name="ビジネス" price="¥14,800" unit="/ 月" popular features={["エンジニア100名まで","営業アカウント10名","全機能利用可能","収益予測・分析","優先サポート","データエクスポート"]}/>
          <PricingCard name="エンタープライズ" price="¥29,800" unit="/ 月" features={["エンジニア無制限","アカウント無制限","全機能利用可能","API連携","専任サポート","カスタム開発対応"]}/>
        </div>
      </Section>

      <Section bg="#fff" id="register">
        <div style={{ maxWidth:520, margin:"0 auto", textAlign:"center" }}>
          <SectionTitle sub="事前登録" title="リリース時に優先案内します" desc="事前登録いただいた方には、リリース時の優先案内と初月無料特典をお届けします。"/>
          {submitted ? (
            <div style={{ background:"#f0fdf4", borderRadius:16, padding:"32px 24px", border:"1px solid #bbf7d0" }}>
              <div style={{ fontSize:36, marginBottom:12 }}>🎉</div>
              <div style={{ fontSize:18, fontWeight:700, color:"#166534", marginBottom:8 }}>登録ありがとうございます！</div>
              <p style={{ fontSize:14, color:"#15803d", margin:0 }}>リリース時に優先的にご案内します。</p>
            </div>
          ) : (
            <div>
              <div style={{ display:"flex", gap:8, maxWidth:440, margin:"0 auto" }}>
                <input type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="メールアドレスを入力" onKeyDown={e=>e.key==="Enter"&&handleSubmit()}
                  style={{ flex:1, padding:"14px 18px", borderRadius:12, border:"1px solid #ddd", fontSize:14, outline:"none" }}/>
                <button onClick={handleSubmit} style={{ background:C.accent, color:"#fff", padding:"14px 28px", borderRadius:12, fontSize:14, fontWeight:700, border:"none", cursor:"pointer", whiteSpace:"nowrap", boxShadow:"0 4px 16px rgba(59,130,246,0.3)" }}>登録する</button>
              </div>
              <p style={{ fontSize:12, color:C.g400, marginTop:12 }}>※ スパムは送りません。いつでも解除できます。</p>
            </div>
          )}
        </div>
      </Section>

      <Section bg={C.g50}>
        <SectionTitle sub="FAQ" title="よくある質問"/>
        <div style={{ maxWidth:640, margin:"0 auto" }}>
          {[
            { q:"無料プランはありますか？", a:"事前登録いただいた方には、リリース後の初月を無料でご利用いただけます。" },
            { q:"データの移行はできますか？", a:"既存のExcelスキルシートからの一括インポート機能を提供予定です。" },
            { q:"セキュリティは大丈夫ですか？", a:"データはすべて暗号化して保存され、アクセス権限も細かく設定できます。" },
            { q:"契約期間の縛りはありますか？", a:"月額制で、いつでも解約可能です。年間契約の場合は2ヶ月分の割引があります。" },
          ].map((f,i)=>(
            <div key={i} style={{ background:"#fff", borderRadius:12, padding:"20px 24px", marginBottom:12, border:"1px solid #e8ecf2" }}>
              <div style={{ fontSize:15, fontWeight:700, color:C.g900, marginBottom:6 }}>{f.q}</div>
              <div style={{ fontSize:14, color:C.g600, lineHeight:1.7 }}>{f.a}</div>
            </div>
          ))}
        </div>
      </Section>

      <div style={{ background:C.navy, padding:"40px 20px", textAlign:"center" }}>
        <div style={{ fontSize:18, fontWeight:800, color:"#fff", marginBottom:8 }}>SkillBase</div>
        <p style={{ fontSize:12, color:"rgba(255,255,255,0.4)", margin:0 }}>SES企業のためのエンジニアデータベース</p>
        <p style={{ fontSize:11, color:"rgba(255,255,255,0.25)", marginTop:20 }}>© 2026 SkillBase. All rights reserved.</p>
      </div>
    </div>
  );
}
