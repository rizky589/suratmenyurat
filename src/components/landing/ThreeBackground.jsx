import { useEffect, useRef } from 'react'
import * as THREE from 'three'

export default function ThreeBackground({ className = '' }) {
  const mountRef = useRef(null)

  useEffect(() => {
    const mount = mountRef.current
    if (!mount) return

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const isDark = document.documentElement.classList.contains('dark')

    const width = mount.clientWidth || 800
    const height = mount.clientHeight || 600

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 100)
    camera.position.z = 14

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setSize(width, height)
    renderer.domElement.setAttribute('aria-hidden', 'true')
    renderer.domElement.style.display = 'block'
    mount.appendChild(renderer.domElement)

    const COUNT = window.innerWidth < 640 ? 90 : 160
    const positions = new Float32Array(COUNT * 3)
    for (let i = 0; i < COUNT; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 30
      positions[i * 3 + 1] = (Math.random() - 0.5) * 18
      positions[i * 3 + 2] = (Math.random() - 0.5) * 16
    }

    const geometry = new THREE.BufferGeometry()
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))

    const material = new THREE.PointsMaterial({
      color: new THREE.Color(isDark ? '#60a5fa' : '#2563eb'),
      size: 0.09,
      transparent: true,
      opacity: isDark ? 0.85 : 0.55,
      sizeAttenuation: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    })
    const points = new THREE.Points(geometry, material)
    scene.add(points)

    const linePositions = []
    const maxDist = 4.4
    for (let i = 0; i < COUNT; i++) {
      for (let j = i + 1; j < COUNT; j++) {
        const dx = positions[i * 3] - positions[j * 3]
        const dy = positions[i * 3 + 1] - positions[j * 3 + 1]
        const dz = positions[i * 3 + 2] - positions[j * 3 + 2]
        if (dx * dx + dy * dy + dz * dz < maxDist * maxDist) {
          linePositions.push(
            positions[i * 3], positions[i * 3 + 1], positions[i * 3 + 2],
            positions[j * 3], positions[j * 3 + 1], positions[j * 3 + 2],
          )
        }
      }
    }
    const lineGeometry = new THREE.BufferGeometry()
    lineGeometry.setAttribute('position', new THREE.Float32BufferAttribute(linePositions, 3))
    const lineMaterial = new THREE.LineBasicMaterial({
      color: new THREE.Color(isDark ? '#2563eb' : '#3b82f6'),
      transparent: true,
      opacity: isDark ? 0.18 : 0.12,
      depthWrite: false,
    })
    const linesGroup = new THREE.LineSegments(lineGeometry, lineMaterial)
    scene.add(linesGroup)

    let rafId = 0
    let running = false
    let mouseX = 0
    let mouseY = 0

    function tick() {
      rafId = requestAnimationFrame(tick)
      const t = Date.now() * 0.001
      points.rotation.y = t * 0.04 + mouseX * 0.15
      points.rotation.x = mouseY * 0.08
      linesGroup.rotation.y = points.rotation.y
      linesGroup.rotation.x = points.rotation.x
      points.position.y = Math.sin(t * 0.5) * 0.35
      linesGroup.position.y = points.position.y
      renderer.render(scene, camera)
    }

    function start() {
      if (!running) {
        running = true
        tick()
      }
    }

    function stop() {
      cancelAnimationFrame(rafId)
      running = false
    }

    const onPointerMove = (e) => {
      const rect = mount.getBoundingClientRect()
      if (rect.width === 0 || rect.height === 0) return
      mouseX = ((e.clientX - rect.left) / rect.width - 0.5) * 2
      mouseY = ((e.clientY - rect.top) / rect.height - 0.5) * 2
    }
    window.addEventListener('pointermove', onPointerMove, { passive: true })

    const onVisibility = () => {
      if (document.hidden) stop()
      else start()
    }
    document.addEventListener('visibilitychange', onVisibility)

    const onResize = () => {
      const w = mount.clientWidth
      const h = mount.clientHeight
      if (!w || !h) return
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      renderer.setSize(w, h)
    }
    const resizeObserver = new ResizeObserver(onResize)
    resizeObserver.observe(mount)

    if (prefersReducedMotion) {
      renderer.render(scene, camera)
    } else {
      start()
    }

    return () => {
      stop()
      window.removeEventListener('pointermove', onPointerMove)
      document.removeEventListener('visibilitychange', onVisibility)
      resizeObserver.disconnect()
      geometry.dispose()
      material.dispose()
      lineGeometry.dispose()
      lineMaterial.dispose()
      renderer.dispose()
      if (renderer.domElement.parentNode === mount) {
        mount.removeChild(renderer.domElement)
      }
    }
  }, [])

  return (
    <div ref={mountRef} aria-hidden="true" className={`pointer-events-none absolute inset-0 ${className}`} />
  )
}
