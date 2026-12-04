import { useCallback, useEffect, useRef, useState } from 'react';

export type ReaderStatus = 'detenido' | 'leyendo' | 'pausado';

// Lee un texto oración por oración y avisa qué oración y palabra van sonando.
// "Continuar" repite la oración en pausa, porque pause() falla en algunos navegadores.
export function useReader(sentences: string[], rate: number) {
  const supported = typeof window !== 'undefined' && 'speechSynthesis' in window;
  const [status, setStatus] = useState<ReaderStatus>('detenido');
  const [sentence, setSentence] = useState(-1);
  const [charIndex, setCharIndex] = useState(-1);
  const [noSpanishVoice, setNoSpanishVoice] = useState(false);
  const session = useRef(0); // invalida eventos de lecturas canceladas
  const current = useRef<SpeechSynthesisUtterance | null>(null);

  useEffect(() => {
    if (!supported) return;
    const check = () => {
      const voices = window.speechSynthesis.getVoices();
      setNoSpanishVoice(
        voices.length > 0 && !voices.some((v) => v.lang.toLowerCase().startsWith('es'))
      );
    };
    check();
    window.speechSynthesis.addEventListener?.('voiceschanged', check);
    return () => window.speechSynthesis.removeEventListener?.('voiceschanged', check);
  }, [supported]);

  const cancel = useCallback(() => {
    session.current += 1;
    if (supported) window.speechSynthesis.cancel();
  }, [supported]);

  const stop = useCallback(() => {
    cancel();
    setStatus('detenido');
    setSentence(-1);
    setCharIndex(-1);
  }, [cancel]);

  const readFrom = (index: number) => {
    if (!supported) return;
    cancel();
    const id = session.current;
    const next = (i: number) => {
      if (id !== session.current) return;
      if (i >= sentences.length) {
        stop();
        return;
      }
      const u = new SpeechSynthesisUtterance(sentences[i]);
      const voices = window.speechSynthesis.getVoices();
      const voice =
        voices.find((v) => /^es[-_](do|us|419|mx)/i.test(v.lang)) ||
        voices.find((v) => v.lang.toLowerCase().startsWith('es'));
      if (voice) u.voice = voice;
      u.lang = voice?.lang ?? 'es-US';
      u.rate = rate;
      u.onboundary = (e) => {
        if (id === session.current && e.name !== 'sentence') setCharIndex(e.charIndex);
      };
      u.onend = () => next(i + 1);
      u.onerror = () => {
        if (id === session.current) stop();
      };
      current.current = u; // evita que el navegador descarte los eventos
      setSentence(i);
      setCharIndex(-1);
      window.speechSynthesis.speak(u);
    };
    setStatus('leyendo');
    next(index);
  };

  const pause = () => {
    cancel();
    setStatus('pausado');
    setCharIndex(-1);
  };

  const play = () => readFrom(status === 'pausado' && sentence >= 0 ? sentence : 0);

  useEffect(() => cancel, [cancel]);

  return { supported, noSpanishVoice, status, sentence, charIndex, play, pause, stop };
}
