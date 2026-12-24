/** Original ambient score — no third-party recording, never autoplays. */

type Voice = {
  osc: OscillatorNode
  gain: GainNode
}

export class AmbientScore {
  private ctx: AudioContext | null = null
  private master: GainNode | null = null
  private voices: Voice[] = []
  private filter: BiquadFilterNode | null = null
  private interval: number | null = null
  private step = 0
  playing = false
  volume = 0.35

  private ensure() {
    if (this.ctx) return
    const ctx = new AudioContext()
    const master = ctx.createGain()
    master.gain.value = this.volume
    const filter = ctx.createBiquadFilter()
    filter.type = 'lowpass'
    filter.frequency.value = 1400
    filter.Q.value = 0.7
    filter.connect(master)
    master.connect(ctx.destination)
    this.ctx = ctx
    this.master = master
    this.filter = filter
  }

  setVolume(v: number) {
    this.volume = Math.min(1, Math.max(0, v))
    if (this.master && this.ctx) {
      this.master.gain.setTargetAtTime(this.volume, this.ctx.currentTime, 0.05)
    }
  }

  async start() {
    this.ensure()
    if (!this.ctx || !this.filter) return
    if (this.ctx.state === 'suspended') await this.ctx.resume()
    if (this.playing) return
    this.playing = true

    const notes = [293.66, 349.23, 392.0, 440.0, 523.25, 392.0, 349.23, 329.63]
    const playStep = () => {
      if (!this.ctx || !this.filter || !this.playing) return
      const freq = notes[this.step % notes.length]
      const osc = this.ctx.createOscillator()
      const gain = this.ctx.createGain()
      osc.type = this.step % 3 === 0 ? 'triangle' : 'sine'
      osc.frequency.value = freq
      const t = this.ctx.currentTime
      gain.gain.setValueAtTime(0, t)
      gain.gain.linearRampToValueAtTime(0.08, t + 0.4)
      gain.gain.exponentialRampToValueAtTime(0.001, t + 3.2)
      osc.connect(gain)
      gain.connect(this.filter)
      osc.start(t)
      osc.stop(t + 3.3)
      this.voices.push({ osc, gain })
      this.voices = this.voices.filter((v) => v.gain.gain.value > 0.0005)
      this.step += 1
    }

    playStep()
    this.interval = window.setInterval(playStep, 1600)
  }

  async stop() {
    this.playing = false
    if (this.interval) {
      window.clearInterval(this.interval)
      this.interval = null
    }
    if (!this.ctx) return
    const t = this.ctx.currentTime
    this.voices.forEach((v) => {
      try {
        v.gain.gain.cancelScheduledValues(t)
        v.gain.gain.setTargetAtTime(0.0001, t, 0.08)
        v.osc.stop(t + 0.4)
      } catch {
        /* already stopped */
      }
    })
    this.voices = []
  }
}

export class TrackPlayer {
  private audio: HTMLAudioElement
  playing = false
  volume = 0.4

  constructor(src: string) {
    this.audio = new Audio(src)
    this.audio.loop = true
    this.audio.preload = 'auto'
    this.audio.volume = this.volume
  }

  setVolume(v: number) {
    this.volume = Math.min(1, Math.max(0, v))
    this.audio.volume = this.volume
  }

  async start() {
    try {
      await this.audio.play()
      this.playing = true
    } catch {
      this.playing = false
    }
  }

  async stop() {
    this.audio.pause()
    this.playing = false
  }
}
