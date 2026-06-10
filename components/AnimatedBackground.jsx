import { useEffect, useRef } from 'react'

export default function AnimatedBackground() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    const resizeCanvas = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }

    resizeCanvas()
    window.addEventListener('resize', resizeCanvas)

    const particles = []
    const particleCount = 50

    class Particle {
      constructor() {
        this.x = Math.random() * canvas.width
        this.y = Math.random() * canvas.height
        this.size = Math.random() * 2 + 1
        this.speedX = Math.random() * 1 - 0.5
        this.speedY = Math.random() * 1 - 0.5
        this.opacity = Math.random() * 0.5 + 0.3
        this.color = ['#00D9FF', '#B700FF', '#FFD700'][Math.floor(Math.random() * 3)]
      }

      update() {
        this.x += this.speedX
        this.y += this.speedY
        this.opacity -= 0.001

        if (this.opacity <= 0) {
          this.x = Math.random() * canvas.width
          this.y = Math.random() * canvas.height
          this.opacity = Math.random() * 0.5 + 0.3
        }

        if (this.x < 0) this.x = canvas.width
        if (this.x > canvas.width) this.x = 0
        if (this.y < 0) this.y = canvas.height
        if (this.y > canvas.height) this.y = 0
      }

      draw() {
        ctx.fillStyle = this.color
        ctx.globalAlpha = this.opacity
        ctx.beginPath()
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2)
        ctx.fill()
        ctx.globalAlpha = 1
      }
    }

    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle())
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height)
      gradient.addColorStop(0, 'rgba(10, 14, 39, 0.5)')
      gradient.addColorStop(0.5, 'rgba(26, 31, 58, 0.5)')
      gradient.addColorStop(1, 'rgba(10, 14, 39, 0.5)')
      ctx.fillStyle = gradient
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      const glow1 = ctx.createRadialGradient(canvas.width * 0.2, canvas.height * 0.5, 0, canvas.width * 0.2, canvas.height * 0.5, canvas.width * 0.4)
      glow1.addColorStop(0, 'rgba(0, 217, 255, 0.1)')
      glow1.addColorStop(1, 'transparent')
      ctx.fillStyle = glow1
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      const glow2 = ctx.createRadialGradient(canvas.width * 0.8, canvas.height * 0.8, 0, canvas.width * 0.8, canvas.height * 0.8, canvas.width * 0.4)
      glow2.addColorStop(0, 'rgba(183, 0, 255, 0.1)')
      glow2.addColorStop(1, 'transparent')
      ctx.fillStyle = glow2
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      particles.forEach(particle => {
        particle.update()
        particle.draw()
      })

      ctx.strokeStyle = 'rgba(0, 217, 255, 0.1)'
      ctx.lineWidth = 1
      ctx.beginPath()
      ctx.moveTo(0, canvas.height * 0.3)
      ctx.quadraticCurveTo(canvas.width * 0.5, canvas.height * 0.2, canvas.width, canvas.height * 0.4)
      ctx.stroke()

      requestAnimationFrame(animate)
    }

    animate()

    return () => window.removeEventListener('resize', resizeCanvas)
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="fixed top-0 left-0 w-full h-full z-0 pointer-events-none"
    />
  )
}
