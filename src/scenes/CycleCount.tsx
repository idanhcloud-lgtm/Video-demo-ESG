import {AbsoluteFill, Easing, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {fontFamily} from '../theme';

/**
 * Daily cycle count improvement, no voice: the six manual steps of today's process, how they fold into the new
 * two-step process (Power Apps + Power Automate), then the before/after figures. Light tone like the source slide.
 * English is the main line, Vietnamese the small one.
 */
const C = {
  bg: '#f4f7fc', ink: '#13265c', sub: '#5a6788', card: '#ffffff', border: '#d9e2f2',
  orange: '#ef7d1a', orangeBg: '#fff3e6', green: '#2e9e4f', greenBg: '#eaf7ee', blue: '#1f5fc8', blueBg: '#e8f0fc', navy: '#0a2f7a',
};
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const ease = {...clamp, easing: Easing.out(Easing.cubic)};

// ---- timeline (seconds) ----
const T = {title: 0, titleOut: 4, cur: 4.2, curSteps: 5.2, stepGap: 1.6, curTimer: 5.2, map: 17.5, fold: 19, nw: 24, auto: 25, app: 31, sap: 37, cmp: 42.5, end: 52.5};
export const CYCLE_COUNT_SECONDS = 57;

type Icon = 'sap' | 'excel' | 'print' | 'worker' | 'keys' | 'pad' | 'flow' | 'sp' | 'apps';

/** Small flat icons drawn in SVG (no third-party logos). */
const Ico: React.FC<{k: Icon; s?: number}> = ({k, s = 84}) => {
  const box = (fill: string, label: string, fg = '#fff') => (
    <svg width={s} height={s} viewBox="0 0 84 84">
      <rect x="8" y="14" width="68" height="46" rx="6" fill="#2b3550" />
      <rect x="13" y="19" width="58" height="36" rx="3" fill={fill} />
      <text x="42" y="44" textAnchor="middle" fontSize="16" fontWeight="800" fill={fg} fontFamily="Arial">{label}</text>
      <rect x="2" y="60" width="80" height="6" rx="3" fill="#2b3550" />
    </svg>
  );
  if (k === 'sap') return box('#1a73d9', 'SAP');
  if (k === 'pad') return box('#0d63c9', 'PAD');
  if (k === 'excel')
    return (
      <svg width={s} height={s} viewBox="0 0 84 84">
        <rect x="26" y="10" width="50" height="64" rx="5" fill="#e8f5ec" stroke="#1d7a43" strokeWidth="3" />
        {[24, 36, 48, 60].map((y) => <line key={y} x1="40" y1={y} x2="70" y2={y} stroke="#1d7a43" strokeWidth="2" />)}
        <rect x="8" y="22" width="36" height="40" rx="5" fill="#1d7a43" />
        <text x="26" y="50" textAnchor="middle" fontSize="24" fontWeight="800" fill="#fff" fontFamily="Arial">X</text>
      </svg>
    );
  if (k === 'print')
    return (
      <svg width={s} height={s} viewBox="0 0 84 84">
        <rect x="24" y="8" width="36" height="22" fill="#fff" stroke="#5a6788" strokeWidth="3" />
        <rect x="8" y="28" width="68" height="30" rx="6" fill="#4a5578" />
        <rect x="22" y="50" width="40" height="26" fill="#fff" stroke="#5a6788" strokeWidth="3" />
        {[58, 64, 70].map((y) => <line key={y} x1="28" y1={y} x2="56" y2={y} stroke="#9aa6c2" strokeWidth="2" />)}
      </svg>
    );
  if (k === 'keys')
    return (
      <svg width={s} height={s} viewBox="0 0 84 84">
        <rect x="4" y="26" width="76" height="34" rx="5" fill="#4a5578" />
        {[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={10 + i * 11.5} y="32" width="8" height="8" rx="2" fill="#dfe5f2" />)}
        {[0, 1, 2, 3, 4, 5].map((i) => <rect key={`b${i}`} x={10 + i * 11.5} y="44" width="8" height="8" rx="2" fill="#dfe5f2" />)}
      </svg>
    );
  if (k === 'worker')
    return (
      <svg width={s} height={s} viewBox="0 0 84 84">
        <rect x="52" y="30" width="26" height="22" fill="#d9a35c" stroke="#9a6a2c" strokeWidth="2" />
        <rect x="52" y="52" width="26" height="22" fill="#e3b06c" stroke="#9a6a2c" strokeWidth="2" />
        <circle cx="30" cy="30" r="12" fill="#f2c79b" />
        <path d="M16 28 Q30 8 44 28 Z" fill="#f5c400" />
        <path d="M12 76 Q12 46 30 46 Q48 46 48 76 Z" fill="#2f6fd6" />
        <rect x="22" y="50" width="16" height="22" fill="#f7a21b" opacity="0.9" />
        <rect x="38" y="54" width="14" height="18" rx="2" fill="#fff" stroke="#5a6788" strokeWidth="2" />
      </svg>
    );
  if (k === 'flow')
    return (
      <svg width={s} height={s} viewBox="0 0 84 84">
        <path d="M22 54 a16 16 0 0 1 4 -31 a20 20 0 0 1 38 6 a13 13 0 0 1 0 25 Z" fill="#dce9fb" stroke="#1f5fc8" strokeWidth="3" />
        {[[30, 46], [42, 34], [54, 46]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="5" fill="#1f5fc8" />)}
        <path d="M30 46 L42 34 L54 46" fill="none" stroke="#1f5fc8" strokeWidth="2.5" />
      </svg>
    );
  if (k === 'sp')
    return (
      <svg width={s} height={s} viewBox="0 0 84 84">
        <circle cx="48" cy="30" r="20" fill="#0e7c7b" />
        <circle cx="58" cy="52" r="15" fill="#13a3a1" />
        <circle cx="44" cy="62" r="11" fill="#5fd0cc" />
        <rect x="8" y="26" width="34" height="34" rx="6" fill="#0b5f5e" />
        <text x="25" y="51" textAnchor="middle" fontSize="22" fontWeight="800" fill="#fff" fontFamily="Arial">S</text>
      </svg>
    );
  // apps
  return (
    <svg width={s} height={s} viewBox="0 0 84 84">
      <path d="M42 8 L74 42 L42 76 L10 42 Z" fill="#742774" />
      <path d="M42 22 L60 42 L42 62 L24 42 Z" fill="#b85ab8" />
      <path d="M42 34 L50 42 L42 50 L34 42 Z" fill="#f2d4f2" />
    </svg>
  );
};

const STEPS: {n: string; icon: Icon; en: string; vi: string; d: string; dv: string; group: 'prep' | 'count' | 'input'}[] = [
  {n: '01', icon: 'sap', en: 'Export SAP data', vi: 'Xuất dữ liệu SAP', d: 'Export from LX03', dv: 'Xuất từ LX03', group: 'prep'},
  {n: '02', icon: 'excel', en: 'Process in Excel', vi: 'Xử lý trên Excel', d: 'Paste and filter by aisle', dv: 'Dán và lọc theo dãy', group: 'prep'},
  {n: '03', icon: 'print', en: 'Print count sheets', vi: 'In phiếu kiểm kê', d: 'Print on paper', dv: 'In ra giấy', group: 'prep'},
  {n: '04', icon: 'worker', en: 'Cycle count', vi: 'Kiểm đếm', d: 'Record results on paper', dv: 'Ghi kết quả lên giấy', group: 'count'},
  {n: '05', icon: 'keys', en: 'Enter data in Excel', vi: 'Nhập lại vào Excel', d: 'Paper → Excel', dv: 'Chép từ giấy sang Excel', group: 'input'},
  {n: '06', icon: 'sap', en: 'Update SAP', vi: 'Cập nhật SAP', d: 'Post count results', dv: 'Cập nhật kết quả kiểm kê', group: 'input'},
];
const GROUP_COL = {prep: C.blue, count: C.green, input: C.orange} as const;
const CARD_W = 270;
const CARD_GAP = 26;
const ROW_X = (1920 - (CARD_W * 6 + CARD_GAP * 5)) / 2;

const Bi: React.FC<{en: string; vi: string; size?: number; color?: string; align?: 'left' | 'center'; weight?: number}> = ({en, vi, size = 30, color = C.ink, align = 'left', weight = 800}) => (
  <div style={{textAlign: align}}>
    <div style={{fontSize: size, fontWeight: weight, color, lineHeight: 1.15}}>{en}</div>
    <div style={{fontSize: Math.round(size * 0.62), fontWeight: 500, color: C.sub, lineHeight: 1.3}}>{vi}</div>
  </div>
);

/** Moving dots along a horizontal connector. */
const Flow: React.FC<{x1: number; x2: number; y: number; t: number; on: boolean; col: string}> = ({x1, x2, y, t, on, col}) => (
  <svg width={1920} height={1080} style={{position: 'absolute', inset: 0, pointerEvents: 'none'}}>
    <line x1={x1} y1={y} x2={x2} y2={y} stroke={col} strokeWidth={4} strokeDasharray="2 10" strokeLinecap="round" opacity={on ? 0.7 : 0} />
    {on ? [0, 0.33, 0.66].map((o) => {
      const p = (t * 0.7 + o) % 1;
      return <circle key={o} cx={x1 + (x2 - x1) * p} cy={y} r={7} fill={col} />;
    }) : null}
  </svg>
);

export const CycleCount: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const fade = (a: number, b: number) => interpolate(t, [a, b], [0, 1], clamp);
  const pop = (at: number) => spring({frame: frame - at * fps, fps, config: {damping: 14}});

  const titleO = fade(0.2, 0.9) * (1 - fade(T.titleOut - 0.5, T.titleOut));
  const curO = fade(T.cur, T.cur + 0.6) * (1 - fade(T.nw - 0.6, T.nw));
  const nwO = fade(T.nw - 0.2, T.nw + 0.5) * (1 - fade(T.cmp - 0.6, T.cmp));
  const cmpO = fade(T.cmp, T.cmp + 0.6) * (1 - fade(T.end - 0.5, T.end));
  const endO = fade(T.end, T.end + 0.6);

  // manual clock: 0 → 30 min while the manual steps (01, 02, 03, 05) show
  const manualMin = Math.round(interpolate(t, [T.curSteps, T.curSteps + T.stepGap * 6], [0, 30], clamp));
  const fold = fade(T.fold, T.fold + 1.2);
  const stepAt = (i: number) => T.curSteps + i * T.stepGap;

  return (
    <AbsoluteFill style={{background: C.bg, fontFamily, color: C.ink}}>
      {/* header band */}
      <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 126, background: '#fff', borderBottom: `1px solid ${C.border}`, opacity: 1 - titleO}}>
        <Img src={staticFile('brand/duytan.png')} style={{position: 'absolute', left: 56, top: 26, height: 48}} />
        <div style={{position: 'absolute', left: 300, top: 22, right: 60}}>
          <div style={{fontSize: 40, fontWeight: 800, color: C.navy}}>Daily Cycle Count Process Optimization</div>
          <div style={{fontSize: 22, color: C.sub}}>Tối ưu quy trình kiểm kê định kỳ hằng ngày · Power Apps + Power Automate</div>
        </div>
      </div>

      {/* ---------- title ---------- */}
      <AbsoluteFill style={{opacity: titleO, alignItems: 'center', justifyContent: 'center', gap: 26}}>
        <Img src={staticFile('brand/duytan.png')} style={{height: 72, transform: `scale(${0.9 + 0.1 * pop(0.2)})`}} />
        <div style={{fontSize: 70, fontWeight: 800, color: C.navy, textAlign: 'center', transform: `translateY(${(1 - fade(0.3, 1.1)) * 24}px)`}}>
          Daily Cycle Count
          <br />
          <span style={{color: C.blue}}>Process Optimization</span>
        </div>
        <div style={{fontSize: 28, color: C.sub, opacity: fade(0.9, 1.5)}}>From paper to a digital workflow · Từ giấy sang quy trình số</div>
        <div style={{display: 'flex', gap: 18, opacity: fade(1.4, 2.0)}}>
          <Ico k="apps" s={70} />
          <Ico k="flow" s={70} />
          <Ico k="sp" s={70} />
        </div>
      </AbsoluteFill>

      {/* ---------- current process ---------- */}
      <AbsoluteFill style={{opacity: curO}}>
        <div style={{position: 'absolute', left: ROW_X, top: 160, display: 'flex', alignItems: 'center', gap: 22}}>
          <div style={{background: C.orange, color: '#fff', fontSize: 30, fontWeight: 800, borderRadius: 12, padding: '10px 22px'}}>CURRENT PROCESS</div>
          <div style={{fontSize: 24, color: C.sub}}>Quy trình hiện tại · 6 steps, mostly manual</div>
        </div>
        {/* manual-time clock */}
        <div style={{position: 'absolute', right: ROW_X, top: 150, background: '#fff', border: `2px solid ${C.orange}`, borderRadius: 16, padding: '8px 22px', textAlign: 'right'}}>
          <div style={{fontSize: 46, fontWeight: 800, color: C.orange, lineHeight: 1.1}}>
            {manualMin}
            <span style={{fontSize: 24}}> min</span>
          </div>
          <div style={{fontSize: 17, color: C.sub}}>Manual steps 01, 02, 03, 05 · Thao tác tay</div>
        </div>

        {/* group labels */}
        {[
          {from: 0, to: 2, g: 'prep' as const, en: 'Prepare count data (manual)', vi: 'Chuẩn bị dữ liệu'},
          {from: 3, to: 3, g: 'count' as const, en: 'Physical count', vi: ''},
          {from: 4, to: 5, g: 'input' as const, en: 'Input & update (manual)', vi: 'Nhập liệu & cập nhật'},
        ].map((gr) => {
          const x = ROW_X + gr.from * (CARD_W + CARD_GAP);
          const w = (gr.to - gr.from + 1) * CARD_W + (gr.to - gr.from) * CARD_GAP;
          return (
            <div key={gr.g} style={{position: 'absolute', left: x, top: 262, width: w, height: 400, borderRadius: 20, background: `${GROUP_COL[gr.g]}12`,
              border: `2px solid ${GROUP_COL[gr.g]}40`, opacity: fade(stepAt(gr.from) - 0.3, stepAt(gr.from) + 0.2) * (1 - fold)}}>
              <div style={{textAlign: 'center', marginTop: 10, fontSize: 19, fontWeight: 800, color: GROUP_COL[gr.g]}}>
                {gr.en} {gr.vi ? <span style={{fontWeight: 500, color: C.sub}}>· {gr.vi}</span> : null}
              </div>
            </div>
          );
        })}

        {STEPS.map((s, i) => {
          const at = stepAt(i);
          const p = pop(at);
          const x = ROW_X + i * (CARD_W + CARD_GAP);
          const col = GROUP_COL[s.group];
          // fold: cards of each old group slide towards the new step they become
          const target = s.group === 'prep' ? 0 : s.group === 'count' ? 1 : 2;
          const tx = (ROW_X + 100 + target * 600 - x) * fold;
          const ty = 330 * fold;
          return (
            <div key={s.n} style={{position: 'absolute', left: x, top: 312, width: CARD_W, height: 330, opacity: interpolate(p, [0, 1], [0, 1]) * (1 - fade(T.fold + 0.8, T.fold + 1.6)),
              transform: `translate(${tx}px, ${ty}px) scale(${(0.85 + 0.15 * p) * (1 - 0.4 * fold)})`, background: C.card, borderRadius: 18, border: `2px solid ${C.border}`,
              boxShadow: '0 8px 24px rgba(19,38,92,0.08)', display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '18px 16px', gap: 10}}>
              <div style={{alignSelf: 'flex-start', width: 46, height: 46, borderRadius: 23, background: col, color: '#fff', fontSize: 20, fontWeight: 800,
                display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                {s.n}
              </div>
              <Ico k={s.icon} s={96} />
              <Bi en={s.en} vi={s.vi} size={26} align="center" />
              <div style={{fontSize: 18, color: C.sub, textAlign: 'center'}}>{s.d}</div>
              {s.group !== 'count' ? (
                <div style={{marginTop: 'auto', fontSize: 15, fontWeight: 700, color: C.orange, background: C.orangeBg, borderRadius: 999, padding: '3px 12px'}}>MANUAL · Làm tay</div>
              ) : (
                <div style={{marginTop: 'auto', fontSize: 15, fontWeight: 700, color: C.green, background: C.greenBg, borderRadius: 999, padding: '3px 12px'}}>ON PAPER · Ghi giấy</div>
              )}
            </div>
          );
        })}
        {/* arrows between cards */}
        {STEPS.slice(0, 5).map((_, i) => {
          const x = ROW_X + (i + 1) * (CARD_W + CARD_GAP) - CARD_GAP / 2;
          return (
            <div key={i} style={{position: 'absolute', left: x - 12, top: 462, fontSize: 30, color: C.sub, opacity: fade(stepAt(i + 1) - 0.2, stepAt(i + 1) + 0.2) * (1 - fold)}}>›</div>
          );
        })}

        {/* paper pain points */}
        <div style={{position: 'absolute', left: ROW_X, right: ROW_X, top: 690, display: 'flex', gap: 22, opacity: fade(T.curSteps + T.stepGap * 6, T.curSteps + T.stepGap * 6 + 0.6) * (1 - fold)}}>
          {[
            {en: 'Paper printed every day', vi: 'In giấy mỗi ngày'},
            {en: 'Data typed twice', vi: 'Nhập liệu hai lần: giấy rồi Excel'},
            {en: 'Copy errors possible', vi: 'Dễ sai khi chép tay'},
          ].map((p) => (
            <div key={p.en} style={{flex: 1, background: '#fff', borderLeft: `6px solid ${C.orange}`, borderRadius: 12, padding: '14px 20px', boxShadow: '0 4px 14px rgba(19,38,92,0.06)'}}>
              <Bi en={p.en} vi={p.vi} size={24} />
            </div>
          ))}
        </div>

        {/* mapping chips while the steps fold */}
        {[
          {en: 'OLD 01 · 02 · 03 → AUTOMATED', col: C.blue, bg: C.blueBg},
          {en: 'OLD 04 → NEW STEP 01', col: C.green, bg: C.greenBg},
          {en: 'OLD 05 · 06 → NEW STEP 02', col: C.orange, bg: C.orangeBg},
        ].map((m, i) => (
          <div key={m.en} style={{position: 'absolute', left: ROW_X + 40 + i * 600, top: 860, width: 520, textAlign: 'center', fontSize: 24, fontWeight: 800, color: m.col,
            background: m.bg, borderRadius: 999, padding: '10px 0', opacity: fade(T.map + i * 0.35, T.map + i * 0.35 + 0.4), transform: `translateY(${(1 - fade(T.map + i * 0.35, T.map + i * 0.35 + 0.4)) * 20}px)`}}>
            {m.en}
          </div>
        ))}
      </AbsoluteFill>

      {/* ---------- new process ---------- */}
      <AbsoluteFill style={{opacity: nwO}}>
        <div style={{position: 'absolute', left: 80, top: 160, display: 'flex', alignItems: 'center', gap: 22}}>
          <div style={{background: C.green, color: '#fff', fontSize: 30, fontWeight: 800, borderRadius: 12, padding: '10px 22px'}}>NEW PROCESS</div>
          <div style={{fontSize: 24, color: C.sub}}>Quy trình mới · only 2 steps for the team</div>
        </div>

        {/* automated background */}
        {(() => {
          const o = fade(T.auto, T.auto + 0.6);
          const nodes: {k: Icon; en: string; vi: string}[] = [
            {k: 'sap', en: 'SAP', vi: 'Dữ liệu tồn'},
            {k: 'pad', en: 'Power Automate Desktop', vi: 'Tự lấy dữ liệu'},
            {k: 'flow', en: 'Cloud Flow + Office Script', vi: 'Tự lọc theo dãy'},
            {k: 'sp', en: 'SharePoint', vi: 'Danh sách kiểm kê'},
          ];
          return (
            <div style={{position: 'absolute', left: 80, top: 250, width: 1760, height: 250, opacity: o, background: C.blueBg, border: `2px solid ${C.blue}55`, borderRadius: 22}}>
              <div style={{position: 'absolute', left: 30, top: 18, display: 'flex', alignItems: 'baseline', gap: 16}}>
                <div style={{fontSize: 26, fontWeight: 800, color: C.blue}}>AUTOMATED BACKGROUND</div>
                <div style={{fontSize: 19, color: C.sub}}>Chạy nền tự động · replaces old steps 01 – 03</div>
              </div>
              {nodes.map((n, i) => {
                const at = T.auto + 0.4 + i * 0.5;
                return (
                  <div key={n.en} style={{position: 'absolute', left: 90 + i * 430, top: 64, width: 300, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6,
                    opacity: fade(at, at + 0.4), transform: `scale(${0.85 + 0.15 * pop(at)})`}}>
                    <Ico k={n.k} s={92} />
                    <Bi en={n.en} vi={n.vi} size={22} align="center" />
                  </div>
                );
              })}
              <div style={{position: 'absolute', left: 30, right: 30, bottom: 14, textAlign: 'center', fontSize: 20, fontWeight: 700, color: C.blue, opacity: fade(T.auto + 2.6, T.auto + 3.2)}}>
                Runs automatically – no manual employee action · Không cần nhân viên thao tác
              </div>
            </div>
          );
        })()}
        {[0, 1, 2].map((i) => (
          <Flow key={i} x1={80 + 90 + i * 430 + 210} x2={80 + 90 + (i + 1) * 430 + 90} y={250 + 110} t={t} on={t > T.auto + 2 + i * 0.3} col={C.blue} />
        ))}

        {/* new step 01: app */}
        {(() => {
          const o = fade(T.app, T.app + 0.6);
          const checks = [
            {en: 'Select aisle to count', vi: 'Chọn dãy cần kiểm'},
            {en: 'Count and verify on tablet', vi: 'Đếm và xác nhận trên máy tính bảng'},
            {en: 'Record any variance', vi: 'Ghi nhận chênh lệch'},
          ];
          return (
            <div style={{position: 'absolute', left: 80, top: 530, width: 1060, height: 440, opacity: o, background: C.greenBg, border: `2px solid ${C.green}55`, borderRadius: 22}}>
              <div style={{position: 'absolute', left: 30, top: 18, display: 'flex', alignItems: 'center', gap: 14}}>
                <div style={{background: C.green, color: '#fff', fontSize: 20, fontWeight: 800, borderRadius: 999, padding: '4px 16px'}}>NEW STEP 01</div>
                <Bi en="Count & record in the app" vi="Kiểm đếm và ghi nhận trên Power Apps" size={28} />
              </div>
              {/* tablet mock */}
              <div style={{position: 'absolute', left: 40, top: 110, width: 400, height: 300, borderRadius: 26, background: '#1f2937', padding: 14, boxShadow: '0 10px 30px rgba(0,0,0,0.2)'}}>
                <div style={{width: '100%', height: '100%', borderRadius: 14, background: '#fff', overflow: 'hidden', fontFamily}}>
                  <div style={{background: '#742774', color: '#fff', fontSize: 18, fontWeight: 700, padding: '8px 14px'}}>Cycle Count · BCT</div>
                  {[['BCT-01-02', '48', '48'], ['BCT-01-03', '60', '58'], ['BCT-02-01', '36', '36'], ['BCT-02-04', '72', '72']].map(([bin, sys, cnt], r) => {
                    const at = T.app + 1.2 + r * 0.7;
                    const done = t > at;
                    const diff = done && sys !== cnt;
                    return (
                      <div key={bin} style={{display: 'flex', alignItems: 'center', fontSize: 17, padding: '9px 14px', borderBottom: '1px solid #eef1f7', background: diff ? '#fff1ea' : done ? '#f0faf3' : '#fff'}}>
                        <div style={{flex: 1.4, fontWeight: 600}}>{bin}</div>
                        <div style={{flex: 1, color: C.sub}}>SAP {sys}</div>
                        <div style={{flex: 1, fontWeight: 700, color: diff ? C.orange : C.green}}>{done ? cnt : '…'}</div>
                        <div style={{width: 26, color: diff ? C.orange : C.green, fontWeight: 800}}>{done ? (diff ? '!' : '✓') : ''}</div>
                      </div>
                    );
                  })}
                  <div style={{margin: '12px 14px', fontSize: 15, color: C.sub, opacity: fade(T.app + 4.2, T.app + 4.6)}}>1 variance recorded · 1 chênh lệch</div>
                </div>
              </div>
              <div style={{position: 'absolute', left: 480, top: 120, display: 'flex', flexDirection: 'column', gap: 22}}>
                {checks.map((c, i) => {
                  const at = T.app + 1 + i * 1.1;
                  return (
                    <div key={c.en} style={{display: 'flex', alignItems: 'center', gap: 16, opacity: fade(at, at + 0.4), transform: `translateX(${(1 - fade(at, at + 0.4)) * 20}px)`}}>
                      <div style={{width: 40, height: 40, borderRadius: 20, background: C.green, color: '#fff', fontSize: 24, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>✓</div>
                      <Bi en={c.en} vi={c.vi} size={26} />
                    </div>
                  );
                })}
                <div style={{display: 'flex', alignItems: 'center', gap: 14, marginTop: 6, opacity: fade(T.app + 4.4, T.app + 4.9)}}>
                  <Ico k="apps" s={60} />
                  <div style={{fontSize: 20, fontWeight: 700, color: '#742774'}}>No paper, no retyping · Không giấy, không nhập lại</div>
                </div>
              </div>
            </div>
          );
        })()}

        {/* new step 02: SharePoint → SAP */}
        {(() => {
          const o = fade(T.sap, T.sap + 0.6);
          return (
            <div style={{position: 'absolute', left: 1170, top: 530, width: 670, height: 440, opacity: o, background: C.orangeBg, border: `2px solid ${C.orange}55`, borderRadius: 22}}>
              <div style={{position: 'absolute', left: 30, top: 18, display: 'flex', alignItems: 'center', gap: 14}}>
                <div style={{background: C.orange, color: '#fff', fontSize: 20, fontWeight: 800, borderRadius: 999, padding: '4px 16px'}}>NEW STEP 02</div>
                <Bi en="Update SAP" vi="Cập nhật SAP" size={28} />
              </div>
              <div style={{position: 'absolute', left: 70, top: 150, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, transform: `scale(${0.85 + 0.15 * pop(T.sap + 0.3)})`}}>
                <Ico k="sp" s={110} />
                <Bi en="SharePoint" vi="Kết quả kiểm kê" size={22} align="center" />
              </div>
              <div style={{position: 'absolute', left: 420, top: 150, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, transform: `scale(${0.85 + 0.15 * pop(T.sap + 0.8)})`}}>
                <Ico k="sap" s={110} />
                <Bi en="SAP" vi="Cập nhật tồn kho" size={22} align="center" />
              </div>
              <div style={{position: 'absolute', left: 40, right: 40, bottom: 26, textAlign: 'center', fontSize: 20, fontWeight: 700, color: C.orange, opacity: fade(T.sap + 1.6, T.sap + 2.2)}}>
                Results go straight from the app to SAP · Không qua Excel
              </div>
            </div>
          );
        })()}
        <Flow x1={1170 + 200} x2={1170 + 430} y={530 + 205} t={t} on={t > T.sap + 1.2} col={C.orange} />
        {/* arrows linking the blocks */}
        <div style={{position: 'absolute', left: 590, top: 498, fontSize: 40, color: C.green, opacity: fade(T.app, T.app + 0.5)}}>▼</div>
        <div style={{position: 'absolute', left: 1142, top: 720, fontSize: 34, color: C.orange, opacity: fade(T.sap, T.sap + 0.5)}}>▶</div>
      </AbsoluteFill>

      {/* ---------- comparison ---------- */}
      <AbsoluteFill style={{opacity: cmpO}}>
        <div style={{position: 'absolute', left: 0, right: 0, top: 170, textAlign: 'center'}}>
          <Bi en="Before vs After" vi="Trước và sau cải tiến" size={46} align="center" />
        </div>
        {(() => {
          const rows = [
            {en: 'Steps for the team', vi: 'Số bước nhân viên thực hiện', a: '6', b: '2', unitA: 'steps', unitB: 'steps'},
            {en: 'Manual handling time', vi: 'Thời gian thao tác tay', a: '30', b: '5', unitA: 'min', unitB: 'min'},
            {en: 'Paper count sheets', vi: 'Phiếu kiểm kê giấy', a: 'Daily', b: 'None', unitA: '', unitB: ''},
            {en: 'Data entry', vi: 'Nhập liệu', a: 'Twice', b: 'Once', unitA: '', unitB: ''},
          ];
          return (
            <div style={{position: 'absolute', left: 230, right: 230, top: 290, display: 'flex', flexDirection: 'column', gap: 16}}>
              <div style={{display: 'flex', fontSize: 22, fontWeight: 800, color: C.sub}}>
                <div style={{flex: 1.6}} />
                <div style={{flex: 1, textAlign: 'center', color: C.orange}}>BEFORE · Trước</div>
                <div style={{flex: 1, textAlign: 'center', color: C.green}}>AFTER · Sau</div>
              </div>
              {rows.map((r, i) => {
                const at = T.cmp + 0.6 + i * 0.5;
                return (
                  <div key={r.en} style={{display: 'flex', alignItems: 'center', background: '#fff', borderRadius: 16, padding: '16px 24px', boxShadow: '0 6px 18px rgba(19,38,92,0.07)',
                    opacity: fade(at, at + 0.4), transform: `translateY(${(1 - fade(at, at + 0.4)) * 20}px)`}}>
                    <div style={{flex: 1.6}}>
                      <Bi en={r.en} vi={r.vi} size={28} />
                    </div>
                    <div style={{flex: 1, textAlign: 'center', fontSize: 42, fontWeight: 800, color: C.orange}}>
                      {r.a} <span style={{fontSize: 22}}>{r.unitA}</span>
                    </div>
                    <div style={{flex: 1, textAlign: 'center', fontSize: 42, fontWeight: 800, color: C.green}}>
                      {r.b} <span style={{fontSize: 22}}>{r.unitB}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          );
        })()}
        <div style={{position: 'absolute', left: 0, right: 0, top: 850, display: 'flex', justifyContent: 'center', opacity: fade(T.cmp + 3, T.cmp + 3.6),
          transform: `scale(${0.9 + 0.1 * pop(T.cmp + 3)})`}}>
          <div style={{background: C.green, color: '#fff', borderRadius: 999, padding: '14px 40px', fontSize: 34, fontWeight: 800}}>
            −25 min/day · −83% manual time <span style={{fontSize: 22, fontWeight: 600}}>· giảm 25 phút mỗi ngày</span>
          </div>
        </div>
      </AbsoluteFill>

      {/* ---------- end ---------- */}
      <AbsoluteFill style={{opacity: endO, alignItems: 'center', justifyContent: 'center', gap: 24, background: C.bg}}>
        <Img src={staticFile('brand/duytan.png')} style={{height: 70}} />
        <div style={{fontSize: 54, fontWeight: 800, color: C.navy, textAlign: 'center'}}>
          From paper to <span style={{color: C.green}}>digital</span>
        </div>
        <div style={{fontSize: 26, color: C.sub}}>Từ giấy sang quy trình số · Power Apps + Power Automate</div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
