/** A shooting star that crosses the sky from the top or left edge, then waits for its next run. */
export class Meteor {
  x = 0
  y = 0
  length = 0
  speed = 0
  angle = 0
  opacity = 0
  fade = 0
  size = 0
  brightness = 0
  activeAt = 0

  constructor(width: number, height: number) {
    this.reset(width, height)
  }

  reset(width: number, height: number) {
    if (Math.random() < 0.5) {
      this.x = -50 - Math.random() * 100
      this.y = Math.random() * height
    } else {
      this.x = Math.random() * width
      this.y = -50 - Math.random() * 100
    }
    this.angle = Math.PI / 4 + (Math.random() * Math.PI) / 4
    this.length = Math.random() * 120 + 60
    this.speed = Math.random() * 8 + 4
    this.opacity = Math.random() * 0.8 + 0.2
    this.fade = Math.random() * 0.004 + 0.001

    const distance = Math.random() * 0.6 + 0.4
    this.size = (1 / distance) * (Math.random() * 0.4 + 0.2)
    this.brightness = (1 / distance) * (Math.random() * 0.3 + 0.2)
    this.activeAt = Date.now() + Math.random() * 5000 + 2000
  }

  get waiting() {
    return Date.now() < this.activeAt
  }

  update(width: number, height: number) {
    if (this.waiting) return
    this.x += this.speed * Math.cos(this.angle)
    this.y += this.speed * Math.sin(this.angle)
    this.opacity -= this.fade
    if (this.opacity <= 0 || this.x > width + 200 || this.y > height + 200) {
      this.reset(width, height)
    }
  }

  draw(ctx: CanvasRenderingContext2D) {
    if (this.waiting) return

    const tailX = this.x - this.length * Math.cos(this.angle)
    const tailY = this.y - this.length * Math.sin(this.angle)
    const width = (3 + Math.random() * 2) * this.size
    const head = this.opacity * this.brightness

    const gradient = ctx.createLinearGradient(this.x, this.y, tailX, tailY)
    gradient.addColorStop(0, `rgb(230 243 255 / ${head})`)
    gradient.addColorStop(0.5, `rgb(230 243 255 / ${head * 0.7})`)
    gradient.addColorStop(1, `rgb(230 243 255 / ${head * 0.2})`)

    const perpX = width * Math.cos(this.angle + Math.PI / 2)
    const perpY = width * Math.sin(this.angle + Math.PI / 2)
    const outline = () => {
      ctx.beginPath()
      ctx.moveTo(this.x + perpX, this.y + perpY)
      ctx.lineTo(this.x - perpX, this.y - perpY)
      ctx.lineTo(tailX - perpX * 0.5, tailY - perpY * 0.5)
      ctx.lineTo(tailX + perpX * 0.5, tailY + perpY * 0.5)
      ctx.closePath()
    }

    ctx.fillStyle = gradient
    outline()
    ctx.fill()

    ctx.fillStyle = `rgb(255 255 255 / ${head})`
    ctx.beginPath()
    ctx.arc(this.x, this.y, 2 * this.size, 0, Math.PI * 2)
    ctx.fill()

    ctx.strokeStyle = `rgb(255 255 255 / ${head * 0.3})`
    ctx.lineWidth = this.size
    outline()
    ctx.stroke()
  }
}
