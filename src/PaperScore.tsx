import type {ReactNode} from 'react';
import {AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';

const serif = '"Songti SC","SimSun","Noto Serif CJK SC","Times New Roman",serif';
const sans = 'Arial,"Microsoft YaHei","Noto Sans CJK SC",system-ui,sans-serif';
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const fastOut = Easing.bezier(.12, .65, .14, 1);
const easeInOut = Easing.bezier(.37, 0, .24, 1);
const hand = 'engraved-hand.webp';

function PaperSurface({children}: {children: ReactNode}) {
  return (
    <AbsoluteFill style={{overflow: 'hidden', background: '#d8d6d1', color: '#141411', isolation: 'isolate'}}>
      <AbsoluteFill style={{background: 'linear-gradient(90deg,#79746a23 0%,transparent 15%,#fff5 37%,#605d5612 49.8%,#5f5a5534 50%,#fffd 50.13%,transparent 53%,#65615b24 100%), radial-gradient(ellipse at 48% 44%,#eeece7,#c9c7c2 81%,#a7a59e)'}}/>
      <AbsoluteFill style={{opacity: .16, mixBlendMode: 'multiply', backgroundImage: 'url(data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22170%22 height=%22170%22%3E%3Cfilter id=%22g%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%22.78%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23g)%22 opacity=%22.8%22/%3E%3C/svg%3E)'}}/>
      <div style={{position: 'absolute', left: '50%', top: 0, bottom: 0, width: '1px', background: '#201c171e'}}/>
      {children}
    </AbsoluteFill>
  );
}

type OrnamentProps = {left: string; top: string; width: string; mirror?: boolean; blur?: number; opacity?: number};
function Ornament({left, top, width, mirror = false, blur = 0, opacity = .86}: OrnamentProps) {
  return <Img src={staticFile(hand)} style={{
    position: 'absolute', left, top, width, opacity, transform: mirror ? 'scaleX(-1)' : undefined,
    filter: `grayscale(1) contrast(.79) blur(${blur}px)`,
  }}/>;
}

const ranking = [
  {name: 'Kimi K3', value: '42.0'},
  {name: 'Fable 5', value: '35.0'},
  {name: 'GPT-5.6 Sol', value: '39.0'},
];

function RankingRows({seconds}: {seconds: number}) {
  const marker = interpolate(seconds, [3.32, 3.84], [0, 100], {...clamp, easing: fastOut});
  return (
    <div style={{position: 'absolute', top: 429, left: 341, width: 1209}}>
      <div style={{position: 'absolute', left: 746, top: 7, width: 378, height: 226, background: '#e5b319',
        clipPath: `inset(0 ${100 - marker}% 0 0)`, opacity: .83, mixBlendMode: 'multiply'}}/>
      {ranking.map((row, i) => {
        const progress = interpolate(seconds, [1.93 + i * .48, 2.19 + i * .48], [0, 1], {...clamp, easing: fastOut});
        const weight = i === 2 ? 650 : 850;
        return (
          <div key={row.name} style={{
            position: 'relative', height: 113, borderBottom: '1px solid #47433843',
            fontFamily: sans, fontWeight: weight, fontSize: 89, letterSpacing: -4, lineHeight: '108px',
            opacity: progress, translate: `0px ${(1 - progress) * 26}px`, clipPath: `inset(0 ${(1 - progress) * 20}% 0 0)`,
          }}>
            <span>{row.name}</span><span style={{position: 'absolute', left: 826, fontVariantNumeric: 'tabular-nums'}}>{row.value}</span>
          </div>
        );
      })}
    </div>
  );
}

export function PaperScoreReveal() {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const seconds = frame / fps;
  const slide = interpolate(seconds, [1.45, 1.96], [0, 1100], {...clamp, easing: easeInOut});
  const chartAlpha = interpolate(seconds, [1.51, 1.88], [0, 1], clamp);
  return (
    <PaperSurface>
      <AbsoluteFill style={{translate: `0px -${slide}px`, opacity: interpolate(seconds, [1.63, 1.94], [1, 0], clamp)}}>
        <Ornament left="-5%" top="59%" width="39%" blur={.75}/>
        <Ornament left="58%" top="48%" width="51%" mirror blur={.85}/>
        <div style={{position: 'absolute', top: 131, left: 287, fontFamily: serif, fontWeight: 900, display: 'flex', alignItems: 'end', gap: 22}}>
          {['长','链路','测试'].map((word, i) => {
            const show = interpolate(seconds, [i * .09, .43 + i * .09], [0, 1], {...clamp, easing: fastOut});
            const size = [284, 203, 155][i];
            return <span key={word} style={{display: 'inline-block', fontSize: size, lineHeight: 1.04, opacity: show,
              transform: `translateY(${(1-show)*126}px) rotate(${[-8,-11,-13][i]}deg)`,
              filter: `blur(${(1-show)*5}px)`,
              marginBottom: [10, 0, 78][i],
            }}>{word}</span>;
          })}
        </div>
        <div style={{position: 'absolute', top: 426, left: 299, fontFamily: 'Arial,sans-serif', fontWeight: 700, fontStyle: 'italic',
          fontSize: 82, color: '#a02739', clipPath: 'inset(0 '+interpolate(seconds, [.16,.77],[100,0],{...clamp,easing: fastOut})+'% 0 0)'}}>Long link testing</div>
      </AbsoluteFill>
      <AbsoluteFill style={{opacity: chartAlpha, translate: `0px ${1120-slide}px`}}>
        <Ornament left="-15%" top="56%" width="34%" blur={2.1}/>
        <Ornament left="-12%" top="26%" width="31%" blur={5.1} opacity={.42}/>
        <Ornament left="86%" top="30%" width="42%" mirror blur={8} opacity={.53}/>
        <Ornament left="80%" top="69%" width="33%" mirror blur={3.1} opacity={.82}/>
        <div style={{position: 'absolute', top: 267, left: 338, fontSize: 65, fontWeight: 740, fontStyle: 'italic', fontFamily: serif, letterSpacing: -1.9}}>SWE Marathon 长链路测试</div>
        <RankingRows seconds={seconds}/>
      </AbsoluteFill>
    </PaperSurface>
  );
}

const fees = [
  {brand: '小鹏图灵 AI 智驾', value: '2027 Q2', unit: '计划订阅，价格待公布', at: -1},
  {brand: '华为乾崑 ADS Max', value: '499 元/月', unit: '连续包月 · 月卡 720 元', at: .42},
  {brand: '蔚来 NOP+', value: '380 元/月', unit: '完整 NAD 680 元/月', at: 3.53},
  {brand: '特斯拉中国', value: '6.4 万元', unit: '一次性选装', at: 5.87},
  {brand: '宝马新世代 iX3', value: '3 年 / 8 年', unit: '城区 / 高速达指定版本', at: -1},
];

export function EpisodeFees() {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const seconds = frame / fps;
  return (
    <AbsoluteFill style={{
      color: '#f7f4ec', backgroundColor: '#081827',
      backgroundImage: 'linear-gradient(138deg,transparent 0 78%,#4c74952c 78.2% 78.5%,transparent 78.7%),linear-gradient(32deg,transparent 0 47%,#30536b37 47.1% 47.3%,transparent 47.5%),radial-gradient(ellipse at 51% 50%,#15334a,#081522 66%)',
      backgroundSize: '190px 141px,240px 220px,100% 100%',
      fontFamily: sans,
    }}>
      <div style={{position: 'absolute', top: 236, left: 0, width: '100%', textAlign: 'center', color: '#8ed2eb', fontSize: 32}}>截至 2026.12.08　·　中国市场</div>
      <div style={{position: 'absolute', top: 306, left: 0, width: '100%', textAlign: 'center', fontWeight: 820, fontSize: 76, letterSpacing: -2}}>智驾收费对照</div>
      <div style={{position: 'absolute', left: 66, top: 479, width: 948, height: 668, borderRadius: 24, overflow: 'hidden'}}>
        <PaperSurface>
          <Ornament left="-12%" top="75%" width="27%" blur={1.9} opacity={.62}/>
          <Ornament left="83%" top="2%" width="25%" mirror blur={2.5} opacity={.52}/>
          <div style={{position: 'absolute', left: 78, right: 68, top: 53}}>
            <div style={{fontFamily: serif, fontSize: 37, fontWeight: 800, fontStyle: 'italic', marginBottom: 20}}>高阶辅助驾驶 · 公开价格</div>
            {fees.map(({brand,value,unit,at},i) => {
              const rise = interpolate(seconds, [i*.055, .19+i*.055], [0,1], {...clamp,easing:fastOut});
              const mark = at < 0 ? 0 : interpolate(seconds,[at, at+.27, at+1.12, at+1.45],[0,1,1,0],clamp);
              return (
                <div key={brand} style={{position: 'relative', height: 90, display: 'grid', gridTemplateColumns: '1fr 236px 210px', alignItems: 'center',
                  borderBottom: '1px solid #392c2351', opacity: rise, translate: `0px ${(1-rise)*12}px`,
                }}>
                  <div style={{position: 'absolute', left: 347, top: 20, width: 218, height: 52, opacity: mark * .83, background: '#efb526', clipPath: `polygon(0 3%, ${mark*100}% 0%, ${mark*100}% 100%, 0 92%)`}}/>
                  <div style={{fontSize: 36, fontWeight: 840}}>{brand}</div>
                  <div style={{position: 'relative', fontSize: 38, fontWeight: 820, fontVariantNumeric: 'tabular-nums'}}>{value}</div>
                  <div style={{fontSize: 26, lineHeight: 1.12, color: '#433e36'}}>{unit}</div>
                </div>
              );
            })}
            <div style={{fontSize: 23, marginTop: 19, color: '#47413a'}}>华为 ADS Max 一次性买断 3.6 万元　·　宝马到期可按年续订</div>
          </div>
        </PaperSurface>
      </div>
      <div style={{position: 'absolute', top: 1173, left: 0, width: '100%', textAlign: 'center', fontSize: 25, color: '#a9bdd0'}}>公开报价与服务条款 · 车型及权益条件各异</div>
      <div style={{position: 'absolute', top: 1455, left: 0, width: '100%', textAlign: 'center', fontSize: 32, fontWeight: 800, color: '#8da2b5'}}>物界前沿</div>
    </AbsoluteFill>
  );
}
