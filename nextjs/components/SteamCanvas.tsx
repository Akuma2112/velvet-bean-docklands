'use client'

import { useEffect, useRef } from 'react'

export const SteamCanvas = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const particlesRef = useRef<
    Array<{
      x: number
      y: number
      size: number
      speedY: number
      speedX: number
      opacity: number
      life: number
      maxLife: number
      wobble: number
      wobbleSpeed: number
      reset: () => void
      update: () => void
      draw: (ctx: CanvasRenderingContext2D) => void
    }>
  >([])
  const mouseRef = useRef({ x: 0, y: 0 })

  useEffect(() => {
    const maybeCanvas = canvasRef.current
    if (!maybeCanvas) return
    const canvas: HTMLCanvasElement = maybeCanvas

    const ctx = canvas.getContext('2d')!
    let animationId: number

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()

    class Particle {
      x = 0
      y = 0
      size = 0
      speedY = 0
      speedX = 0
      opacity = 0
      life = 0
      maxLife = 0
      wobble = 0
      wobbleSpeed = 0

      constructor() {
        this.reset()
      }

      reset() {
        this.x = canvas.width / 2 + (Math.random() - 0.5) * 200
        this.y = canvas.height + 20
        this.size = Math.random() * 3 + 1
        this.speedY = Math.random() * 1 + 0.5
        this.speedX = (Math.random() - 0.5) * 0.3
        this.opacity = Math.random() * 0.3 + 0.1
        this.life = 0
        this.maxLife = Math.random() * 200 + 100
        this.wobble = Math.random() * Math.PI * 2
        this.wobbleSpeed = Math.random() * 0.02 + 0.01
      }

      update() {
        this.life++
        this.y -= this.speedY
        this.wobble += this.wobbleSpeed
        this.x += this.speedX + Math.sin(this.wobble) * 0.3

        const dx = this.x - mouseRef.current.x
        const dy = this.y - mouseRef.current.y
        const dist = Math.sqrt(dx * dx + dy * dy)
        if (dist < 100) {
          this.x += (dx / dist) * 0.5
        }

        const lifeRatio = this.life / this.maxLife
        this.opacity = 0.3 * (1 - lifeRatio)
        this.size = (Math.random() * 2 + 1) * (1 + lifeRatio)

        if (this.life >= this.maxLife || this.y < -50) {
          this.reset()
        }
      }

      draw(ctx: CanvasRenderingContext2D) {
        ctx.beginPath()
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(232, 221, 208, ${this.opacity})`
        ctx.fill()
      }
    }

    for (let i = 0; i < 60; i++) {
      const particle = new Particle()
      particle.y = Math.random() * canvas.height
      particle.life = Math.random() * particle.maxLife
      particlesRef.current.push(particle)
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      particlesRef.current.forEach((particle) => {
        particle.update()
        particle.draw(ctx)
      })
      animationId = requestAnimationFrame(animate)
    }
    animate()

    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY }
    }

    window.addEventListener('resize', resize)
    window.addEventListener('mousemove', handleMouseMove)

    return () => {
      cancelAnimationFrame(animationId)
      window.removeEventListener('resize', resize)
      window.removeEventListener('mousemove', handleMouseMove)
      particlesRef.current = []
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 pointer-events-none"
      data-testid="steam-canvas"
    />
  )
}
