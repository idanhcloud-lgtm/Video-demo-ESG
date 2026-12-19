import {loadFont} from '@remotion/fonts';
import {AbsoluteFill, Audio, Easing, Freeze, OffthreadVideo, Sequence, interpolate, staticFile, useCurrentFrame} from 'remotion';

/**
 * Family clip: Bia in Da Lat, asleep the whole trip. Vertical 1080×1920, 30 fps.
 * Clips (public/bia/, kept out of git) were converted from the phone's HDR to SDR and slowed to 1.6×.
 * The music is an original music-box lullaby generated for this video (public/bia/lullaby.wav).
 */
const HAND = 'Patrick Hand';
['latin', 'vietnamese'].forEach((sub) =>
  loadFont({family: HAND, url: staticFile(`fonts/patrick-hand-${sub}-400-normal.woff2`), weight: '400'}),
);

const XF = 15; // crossfade frames
const CLIPS: {f: string; n: number; cap?: string; sub?: string; zzz?: [number, number]}[] = [
  {f: '8316', n: 126, cap: 'Bia đi Đà Lạt', sub: 'Tháng 12 · 2026'},
  {f: '8317', n: 149, cap: 'Trời se lạnh, gió hiu hiu…', zzz: [640, 560]},
  {f: '8318', n: 154, cap: 'Mẹ bế Bia đi ngắm phố'},
  {f: '8319', n: 158, cap: '…mà Bia ngủ mất tiêu', zzz: [700, 520]},
  {f: '8320', n: 119, cap: 'Cảnh đẹp thế này…'},
  {f: '8392', n: 127, cap: '…Bia vẫn chọn ngủ', zzz: [700, 620]},
];
const STARTS: number[] = [];
{
  let s = 0;
  CLIPS.forEach((c) => {
    STARTS.push(s);
    s += c.n - XF;
  });
}
const LAST = CLIPS.length - 1;
const END_AT = STARTS[LAST] + CLIPS[LAST].n - 1;
const HOLD = 84;
export const BIA_DALAT_FRAMES = END_AT + HOLD;

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

const Zzz: React.FC<{x: number; y: number; f: number}> = ({x, y, f}) => (
  <>
    {[0, 1, 2].map((i) => {
      const p = ((f / 30 + i * 0.7) % 2.1) / 2.1;
      return (
        <div key={i} style={{position: 'absolute', left: x + p * 90 + i * 10, top: y - p * 220, fontFamily: HAND, fontSize: 56 + i * 14, color: '#fff',
          opacity: interpolate(p, [0, 0.15, 0.75, 1], [0, 0.95, 0.95, 0]), textShadow: '0 3px 10px rgba(0,0,0,0.45)', transform: `rotate(${-12 + i * 6}deg)`}}>
          z
        </div>
      );
    })}
  </>
);

const Caption: React.FC<{text: string; sub?: string; f: number; n: number}> = ({text, sub, f, n}) => {
  const o = interpolate(f, [12, 30, n - 28, n - 12], [0, 1, 1, 0], clamp);
  const y = interpolate(f, [12, 34], [26, 0], {...clamp, easing: Easing.out(Easing.cubic)});
  return (
    <div style={{position: 'absolute', left: 60, right: 60, bottom: 300, textAlign: 'center', opacity: o, transform: `translateY(${y}px)`}}>
      <div style={{fontFamily: HAND, fontSize: sub ? 118 : 84, color: '#fff', lineHeight: 1.1, textShadow: '0 4px 18px rgba(0,0,0,0.55), 0 1px 3px rgba(0,0,0,0.6)'}}>{text}</div>
      {sub ? <div style={{fontFamily: HAND, fontSize: 52, color: '#ffe9c7', marginTop: 8, textShadow: '0 3px 12px rgba(0,0,0,0.6)'}}>{sub}</div> : null}
    </div>
  );
};

export const BiaDaLat: React.FC = () => {
  const frame = useCurrentFrame();
  const endF = frame - END_AT;
  const endO = interpolate(endF, [0, 20], [0, 1], clamp);
  const fadeOut = interpolate(frame, [BIA_DALAT_FRAMES - 20, BIA_DALAT_FRAMES - 1], [0, 1], clamp);
  return (
    <AbsoluteFill style={{background: '#000'}}>
      {CLIPS.map((c, i) => {
        const f = frame - STARTS[i];
        const inO = i === 0 ? interpolate(f, [0, 12], [0, 1], clamp) : interpolate(f, [0, XF], [0, 1], clamp);
        const zoom = interpolate(f, [0, c.n], [1.0, 1.07]);
        return (
          <Sequence key={c.f} from={STARTS[i]} durationInFrames={c.n}>
            <AbsoluteFill style={{opacity: inO, transform: `scale(${zoom})`}}>
              <OffthreadVideo src={staticFile(`bia/${c.f}.mp4`)} muted style={{width: '100%', height: '100%', objectFit: 'cover'}} />
            </AbsoluteFill>
          </Sequence>
        );
      })}
      {/* hold the last shot for the end card */}
      <Sequence from={END_AT} durationInFrames={HOLD}>
        <Freeze frame={CLIPS[LAST].n - 1}>
          <AbsoluteFill style={{transform: 'scale(1.07)'}}>
            <OffthreadVideo src={staticFile(`bia/${CLIPS[LAST].f}.mp4`)} muted style={{width: '100%', height: '100%', objectFit: 'cover'}} />
          </AbsoluteFill>
        </Freeze>
      </Sequence>

      {/* soft warm vignette */}
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 45%, rgba(255,200,150,0) 55%, rgba(40,20,10,0.45) 100%)'}} />
      <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(0,0,0,0) 60%, rgba(0,0,0,0.35) 100%)'}} />

      {CLIPS.map((c, i) => {
        const f = frame - STARTS[i];
        if (f < 0 || f >= c.n) return null;
        return (
          <AbsoluteFill key={`t${c.f}`}>
            {c.zzz && f > 20 ? <Zzz x={c.zzz[0]} y={c.zzz[1]} f={f} /> : null}
            {c.cap ? <Caption text={c.cap} sub={c.sub} f={f} n={c.n} /> : null}
          </AbsoluteFill>
        );
      })}

      {/* end card */}
      {endF >= 0 ? (
        <AbsoluteFill style={{background: `rgba(20,12,8,${0.45 * endO})`, alignItems: 'center', justifyContent: 'flex-end', paddingBottom: 300, opacity: endO}}>
          <Zzz x={720} y={640} f={endF + 40} />
          <div style={{fontFamily: HAND, fontSize: 110, color: '#fff', textShadow: '0 4px 18px rgba(0,0,0,0.6)', textAlign: 'center', lineHeight: 1.1,
            transform: `translateY(${interpolate(endF, [0, 24], [30, 0], {...clamp, easing: Easing.out(Easing.cubic)})}px)`}}>
            Đà Lạt của Bia
          </div>
          <div style={{fontFamily: HAND, fontSize: 76, color: '#ffe9c7', marginTop: 10, opacity: interpolate(endF, [16, 34], [0, 1], clamp), textShadow: '0 3px 12px rgba(0,0,0,0.6)'}}>
            ngủ là chính
          </div>
        </AbsoluteFill>
      ) : null}
      <AbsoluteFill style={{background: '#000', opacity: fadeOut}} />

      <Audio src={staticFile('bia/lullaby.wav')}
        volume={(f) => interpolate(f, [0, 15, BIA_DALAT_FRAMES - 45, BIA_DALAT_FRAMES - 1], [0, 0.9, 0.9, 0], clamp)} />
    </AbsoluteFill>
  );
};
