import { useState } from "react";
import {
  ArrowLeft,
  ArrowUpLeft,
  Check,
  ChevronLeft,
  CircleHelp,
  Clapperboard,
  Languages,
  Monitor,
  MonitorPlay,
  Radio,
  Settings2,
  ShieldCheck,
  Sparkles,
  Subtitles,
  Tv,
  Wifi,
  X,
} from "lucide-react";

const steps = [
  {
    number: "01",
    icon: MonitorPlay,
    title: "التقاط مشهد اللعبة",
    description: "نقرأ الصورة التي تظهر على الكمبيوتر أثناء اللعب أو البث.",
    state: "ضمن الخطة",
  },
  {
    number: "02",
    icon: Subtitles,
    title: "التعرّف على الكلام",
    description: "يستخرج محرك OCR النص الظاهر على الشاشة، مع توقيته ومكانه.",
    state: "ضمن الخطة",
  },
  {
    number: "03",
    icon: Languages,
    title: "صياغة عربية طبيعية",
    description: "نحوّل النص إلى ترجمة عربية واضحة ثم نجهّزها للعرض.",
    state: "ضمن الخطة",
  },
];

function App() {
  const [showArabic, setShowArabic] = useState(true);
  const [showNotice, setShowNotice] = useState(true);

  const scrollToHow = () => {
    document.getElementById("how-it-works")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <main>
      <header className="topbar">
        <a className="brand" href="#home" aria-label="TARJAMAT home">
          <span className="brand-mark"><Languages size={21} strokeWidth={2.2} /></span>
          <span className="brand-name">تَرْجَمات<span>TARJAMAT</span></span>
        </a>
        <nav className="desktop-nav" aria-label="التنقل الرئيسي">
          <a href="#home" className="nav-active">الرئيسية</a>
          <a href="#how-it-works">كيف تعمل</a>
          <a href="#devices">الأجهزة</a>
          <a href="#roadmap">خطة المشروع</a>
        </nav>
        <a className="topbar-link" href="#preview">معاينة الترجمة <ArrowUpLeft size={16} /></a>
      </header>

      <section className="hero page-width" id="home">
        <div className="hero-copy">
          <div className="eyebrow"><span className="pulse-dot" /> مشروع قيد البناء <span className="eyebrow-divider">/</span> الإصدار التأسيسي 0.1</div>
          <h1>اللعبة بلغتها الأصلية.<br /><span>والقصة بلغتك أنت.</span></h1>
          <p className="hero-description">
            تَرْجَمات مشروع يهدف إلى تحويل حوارات الألعاب إلى ترجمة عربية واضحة في الوقت الفعلي، مع تجربة مصممة للاعب العربي.
          </p>
          <div className="hero-actions">
            <button className="button-primary" onClick={scrollToHow}>اكتشف طريقة العمل <ArrowLeft size={17} /></button>
            <a className="button-secondary" href="#preview"><span className="play-icon">▶</span> شاهد معاينة توضيحية</a>
          </div>
          <div className="hero-footnote"><ShieldCheck size={16} /> لا تعديل على جهاز PS5 ولا كسر حماية.</div>
        </div>

        <div className="hero-visual" id="preview">
          <div className="visual-glow" />
          <div className="game-window">
            <div className="game-window-top">
              <div className="window-lights"><i /><i /><i /></div>
              <span>مشهد توضيحي</span>
              <span className="demo-tag">DEMO</span>
            </div>
            <div className="scene">
              <div className="scene-sun" />
              <div className="scene-moon" />
              <div className="scene-mountain mountain-back" />
              <div className="scene-mountain mountain-front" />
              <div className="scene-ground" />
              <div className="scene-person"><span /></div>
              <div className="scene-caption">
                <div className="caption-meta"><span className="caption-live" /> معاينة شكل الترجمة</div>
                {showArabic ? (
                  <>
                    <p className="caption-original">We need to get out of here.</p>
                    <p className="caption-arabic">علينا أن نخرج من هنا.</p>
                  </>
                ) : (
                  <p className="caption-original caption-only">We need to get out of here.</p>
                )}
              </div>
            </div>
          </div>
          <div className="floating-note note-top"><span className="note-icon"><Languages size={16} /></span><span><b>اللغة المستهدفة</b><small>العربية الفصحى</small></span><Check size={15} className="note-check" /></div>
          <div className="floating-note note-bottom"><span className="wifi-icon"><Wifi size={16} /></span><span><b>استقبال محلي</b><small>عبر شبكة المنزل — مخطط</small></span></div>
          <div className="visual-controls">
            <span>إظهار الترجمة العربية</span>
            <button className={showArabic ? "toggle is-on" : "toggle"} onClick={() => setShowArabic(!showArabic)} aria-label="تبديل الترجمة العربية" aria-pressed={showArabic}><i /></button>
          </div>
          <span className="visual-caption">النص المعروض مثال تصميمي، وليس التقاطاً حقيقياً من لعبة.</span>
        </div>
      </section>

      <section className="status-strip page-width">
        <div className="status-item"><span className="status-icon"><Monitor size={18} /></span><span><b>Windows أولاً</b><small>منصة التطوير الأولى</small></span></div>
        <div className="status-item"><span className="status-icon"><Radio size={18} /></span><span><b>ترجمة فورية</b><small>الهدف الأساسي للمشروع</small></span></div>
        <div className="status-item"><span className="status-icon"><Tv size={18} /></span><span><b>تلفزيونات ذكية</b><small>استقبال عبر المتصفح حسب التوافق</small></span></div>
        <div className="status-item"><span className="status-icon"><ShieldCheck size={18} /></span><span><b>بدون تعديل الجهاز</b><small>لا كسر حماية لـ PS5</small></span></div>
      </section>

      <section className="section page-width" id="how-it-works">
        <div className="section-heading">
          <div><span className="section-kicker">الفكرة التقنية</span><h2>من مشهد اللعبة إلى ترجمة مفهومة</h2></div>
          <p>هذه هي المراحل التي سنبنيها ونختبرها واحدة تلو الأخرى.</p>
        </div>
        <div className="steps-grid">
          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <article className="step-card" key={step.number}>
                <div className="step-card-top"><span className="step-icon"><Icon size={21} /></span><span className="step-number">{step.number}</span></div>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
                <span className="planned-label"><span /> {step.state}</span>
              </article>
            );
          })}
        </div>
      </section>

      <section className="devices-section" id="devices">
        <div className="page-width devices-inner">
          <div className="section-heading">
            <div><span className="section-kicker">الأجهزة المستهدفة</span><h2>نريد أن نصل إلى شاشتك</h2></div>
            <p>لن نعتمد على وجود Google Play؛ سنختبر المتصفح والتثبيت الجانبي حيثما كان متاحاً.</p>
          </div>
          <div className="device-list">
            <div className="device-row"><span className="device-icon"><Monitor size={20} /></span><span className="device-copy"><b>كمبيوتر Windows</b><small>أول منصة سنبني عليها الالتقاط والترجمة.</small></span><span className="device-status current">الأولوية الأولى</span></div>
            <div className="device-row"><span className="device-icon"><Tv size={20} /></span><span className="device-copy"><b>Samsung Tizen و LG webOS</b><small>استقبال من المتصفح قيد الاختبار، حسب إمكانيات كل تلفزيون.</small></span><span className="device-status">نحتاج اختباراً</span></div>
            <div className="device-row"><span className="device-icon"><Radio size={20} /></span><span className="device-copy"><b>Android TV و Fire TV</b><small>متصفح أو تطبيق جانبي عند توفر الدعم.</small></span><span className="device-status">مرحلة لاحقة</span></div>
            <div className="device-row"><span className="device-icon"><Clapperboard size={20} /></span><span className="device-copy"><b>PS5 عبر Remote Play</b><small>نبدأ باختبار عرض اللعبة على الكمبيوتر، دون تعديل جهاز PlayStation.</small></span><span className="device-status">اختبار تقني</span></div>
          </div>
          {showNotice && (
            <div className="compatibility-notice">
              <CircleHelp size={18} />
              <p><b>ملاحظة مهمة عن التلفزيونات:</b> صفحة المتصفح تستطيع عرض الترجمة داخلها، لكنها لا تستطيع عادةً وضع طبقة فوق مدخل HDMI أو فوق تطبيق آخر في التلفزيون. سنبحث عن طريقة العرض المناسبة لكل جهاز، ولن ندّعي دعماً غير مختبر.</p>
              <button onClick={() => setShowNotice(false)} aria-label="إغلاق التنبيه"><X size={16} /></button>
            </div>
          )}
        </div>
      </section>

      <section className="section page-width roadmap-section" id="roadmap">
        <div className="section-heading">
          <div><span className="section-kicker">خارطة الطريق</span><h2>نبني الأساس، ثم نوسّع الدعم</h2></div>
          <span className="roadmap-badge"><Sparkles size={14} /> نبدأ الآن</span>
        </div>
        <div className="roadmap-line">
          <div className="roadmap-item active"><span className="roadmap-point" /><div><small>المرحلة 01</small><b>واجهة المشروع والأساس التقني</b><p>تم إنشاء المستودع والواجهة الأولية.</p></div><span className="roadmap-state">قيد التأسيس</span></div>
          <div className="roadmap-item"><span className="roadmap-point" /><div><small>المرحلة 02</small><b>التقاط الشاشة و OCR</b><p>التعرف على النصوص الظاهرة في نافذة اللعبة.</p></div><span className="roadmap-state">لاحقاً</span></div>
          <div className="roadmap-item"><span className="roadmap-point" /><div><small>المرحلة 03</small><b>محرك الترجمة والعرض</b><p>ترجمة عربية وضبط حجم ومكان الترجمة.</p></div><span className="roadmap-state">لاحقاً</span></div>
          <div className="roadmap-item"><span className="roadmap-point" /><div><small>المرحلة 04</small><b>الاستقبال عبر الشبكة والتلفزيونات</b><p>اختبار أجهزة فعلية دون الاعتماد على متجر التطبيقات.</p></div><span className="roadmap-state">لاحقاً</span></div>
        </div>
      </section>

      <footer className="footer">
        <div className="page-width footer-inner">
          <a className="brand footer-brand" href="#home"><span className="brand-mark"><Languages size={19} /></span><span className="brand-name">تَرْجَمات<span>TARJAMAT</span></span></a>
          <span>عِش اللعبة بلغتك.</span>
          <a href="https://github.com/alaghamustapha10-bot/tarjamat" target="_blank" rel="noreferrer">مستودع المشروع <ArrowUpLeft size={14} /></a>
        </div>
      </footer>
    </main>
  );
}

export default App;
