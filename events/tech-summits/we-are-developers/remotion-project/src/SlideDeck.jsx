import React from 'react';
import {AbsoluteFill, Img, Sequence, interpolate, staticFile, useCurrentFrame} from 'remotion';
import talkData from './data/talks.json';

const SmartArtSlide = ({title, smartCards, index, total, durationInFrames}) => {
  const frame = useCurrentFrame();
  const fadeFrames = Math.min(18, Math.floor(durationInFrames / 4));
  const opacity = interpolate(
    frame,
    [0, fadeFrames, durationInFrames - fadeFrames, durationInFrames],
    [0, 1, 1, 0],
    {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}
  );

  const colors = ['#38bdf8', '#818cf8', '#34d399', '#fbbf24'];

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#0f172a',
        color: '#f8fafc',
        padding: '60px 80px',
        fontFamily: 'system-ui, -apple-system, sans-serif',
        opacity,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
      }}
    >
      <div>
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14}}>
          <span style={{fontSize: 22, color: '#38bdf8', fontWeight: 700, letterSpacing: 1}}>
            WE ARE DEVELOPERS 2026
          </span>
          <span style={{fontSize: 20, color: '#94a3b8', fontWeight: 600}}>
            Session {index + 1} / {total}
          </span>
        </div>
        <h1 style={{fontSize: 50, fontWeight: 800, margin: 0, lineHeight: 1.15}}>{title}</h1>
      </div>

      {/* Pure-CSS SmartArt Process / Card Grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: smartCards.length <= 2 ? '1fr 1fr' : 'repeat(2, 1fr)',
          gap: 28,
          margin: '36px 0',
          flex: 1,
          alignContent: 'center',
        }}
      >
        {smartCards.map((card, i) => (
          <div
            key={i}
            style={{
              backgroundColor: '#1e293b',
              borderLeft: `8px solid ${colors[i % colors.length]}`,
              borderRadius: 16,
              padding: '28px 32px',
              display: 'flex',
              flexDirection: 'column',
              gap: 12,
              boxShadow: '0 10px 25px rgba(0,0,0,0.3)',
            }}
          >
            <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
              <span
                style={{
                  backgroundColor: colors[i % colors.length],
                  color: '#0f172a',
                  fontWeight: 800,
                  fontSize: 20,
                  width: 36,
                  height: 36,
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                {i + 1}
              </span>
              <span style={{fontSize: 26, fontWeight: 700, color: '#f8fafc'}}>{card.label}</span>
            </div>
            {card.detail && (
              <p style={{margin: 0, fontSize: 21, color: '#cbd5e1', lineHeight: 1.4}}>{card.detail}</p>
            )}
          </div>
        ))}
      </div>

      {/* Bottom progress bar */}
      <div style={{height: 6, backgroundColor: '#1e293b', borderRadius: 3, overflow: 'hidden'}}>
        <div
          style={{
            height: '100%',
            width: `${((index + 1) / total) * 100}%`,
            backgroundColor: '#38bdf8',
          }}
        />
      </div>
    </AbsoluteFill>
  );
};

const DiagramSlide = ({title, image, durationInFrames}) => {
  const frame = useCurrentFrame();
  const fadeFrames = Math.min(18, Math.floor(durationInFrames / 4));
  const opacity = interpolate(
    frame,
    [0, fadeFrames, durationInFrames - fadeFrames, durationInFrames],
    [0, 1, 1, 0],
    {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}
  );

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#0f172a',
        color: '#f8fafc',
        padding: '48px 72px',
        fontFamily: 'system-ui, -apple-system, sans-serif',
        opacity,
        display: 'flex',
        flexDirection: 'column',
        gap: 24,
      }}
    >
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
        <h2 style={{fontSize: 36, fontWeight: 700, margin: 0, color: '#f8fafc'}}>{title}</h2>
        <span style={{fontSize: 20, color: '#38bdf8', fontWeight: 600}}>Architecture Diagram</span>
      </div>
      <div
        style={{
          flex: 1,
          backgroundColor: '#ffffff',
          borderRadius: 20,
          padding: 32,
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          overflow: 'hidden',
        }}
      >
        <Img
          src={staticFile(image)}
          style={{maxWidth: '100%', maxHeight: '100%', objectFit: 'contain'}}
        />
      </div>
    </AbsoluteFill>
  );
};

export const SlideDeck = () => {
  const fps = 30;
  return (
    <AbsoluteFill style={{backgroundColor: '#0f172a'}}>
      {talkData.map((talk, idx) => {
        const totalFrames = Math.round(talk.duration * fps);
        if (talk.image) {
          const half = Math.floor(totalFrames / 2);
          return (
            <React.Fragment key={idx}>
              <Sequence from={talk.offset} durationInFrames={half}>
                <SmartArtSlide
                  title={talk.title}
                  smartCards={talk.smartCards}
                  index={idx}
                  total={talkData.length}
                  durationInFrames={half}
                />
              </Sequence>
              <Sequence from={talk.offset + half} durationInFrames={totalFrames - half}>
                <DiagramSlide
                  title={talk.title}
                  image={talk.image}
                  durationInFrames={totalFrames - half}
                />
              </Sequence>
            </React.Fragment>
          );
        }
        return (
          <Sequence key={idx} from={talk.offset} durationInFrames={totalFrames}>
            <SmartArtSlide
              title={talk.title}
              smartCards={talk.smartCards}
              index={idx}
              total={talkData.length}
              durationInFrames={totalFrames}
            />
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};
