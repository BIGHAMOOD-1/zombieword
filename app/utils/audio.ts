/**
 * 音频工具函数
 * 使用 Web Audio API 生成简单的音效
 */

type SoundType = 'click' | 'shoot' | 'error' | 'buff' | 'heal';

const audioContext = typeof window !== 'undefined' 
  ? (new (window.AudioContext || (window as any).webkitAudioContext)() || null)
  : null;

/**
 * 生成音调
 */
function playTone(
  frequency: number,
  duration: number,
  type: OscillatorType = 'sine',
  volume: number = 0.3
) {
  if (!audioContext) return;

  try {
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);

    oscillator.frequency.value = frequency;
    oscillator.type = type;

    gainNode.gain.setValueAtTime(volume, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + duration);

    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + duration);
  } catch (e) {
    // 静默失败，如果音频上下文不可用
    console.warn('Audio playback failed:', e);
  }
}

/**
 * 播放音效
 */
export function playSound(type: SoundType) {
  if (!audioContext) return;

  // 如果音频上下文被暂停（浏览器策略），尝试恢复
  if (audioContext.state === 'suspended') {
    audioContext.resume().catch(() => {});
  }

  switch (type) {
    case 'click':
      // 短促的高音
      playTone(800, 0.05, 'sine', 0.2);
      break;
    
    case 'shoot':
      // 射击音效：快速下降的音调
      playTone(400, 0.1, 'square', 0.3);
      setTimeout(() => playTone(300, 0.1, 'square', 0.2), 50);
      break;
    
    case 'error':
      // 错误音效：低沉的音调
      playTone(200, 0.2, 'sawtooth', 0.3);
      break;
    
    case 'buff':
      // 增益音效：上升的音调
      playTone(300, 0.15, 'sine', 0.25);
      setTimeout(() => playTone(500, 0.15, 'sine', 0.2), 50);
      break;
    
    case 'heal':
      // 治疗音效：柔和的上扬音调
      playTone(400, 0.2, 'sine', 0.25);
      setTimeout(() => playTone(600, 0.2, 'sine', 0.2), 100);
      break;
    
    default:
      break;
  }
}

