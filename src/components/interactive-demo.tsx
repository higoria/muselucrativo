'use client'

import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import type { KeyboardEvent } from 'react'
import { ArrowRight, Check, Circle, RotateCcw, Terminal } from 'lucide-react'
import { demos } from '@/lib/content'
import { MuseMark } from './visuals'

const reducedMotionQuery = '(prefers-reduced-motion: reduce)'

function subscribeToMotion(callback: () => void) {
  const query = matchMedia(reducedMotionQuery)
  query.addEventListener('change', callback)
  return () => query.removeEventListener('change', callback)
}

export function InteractiveDemo() {
  const [active, setActive] = useState(0)
  const [play, setPlay] = useState(0)
  const [tick, setTick] = useState(0)
  const [visible, setVisible] = useState(false)
  const reducedMotion = useSyncExternalStore(subscribeToMotion, () => matchMedia(reducedMotionQuery).matches, () => false)
  const demo = demos[active]
  const visualChars = Math.min(demo.prompt.length, tick * 5)
  const typingTicks = Math.ceil(demo.prompt.length / 5)
  const steps = reducedMotion ? (visible ? demo.steps.length : 0) : Math.max(0, Math.min(demo.steps.length, Math.floor((tick - typingTicks) / 11)))
  const finished = steps === demo.steps.length
  const panel = useRef<HTMLElement>(null)
  const tabs = useRef<(HTMLButtonElement | null)[]>([])

  useEffect(() => {
    const element = panel.current
    if (!element) return
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      setVisible(true)
      observer.disconnect()
    }, { threshold: 0.2 })
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!visible || reducedMotion) return
    let frame = 0
    const timer = window.setInterval(() => {
      frame += 1
      setTick(frame)
      if (frame >= typingTicks + 11 * demo.steps.length) window.clearInterval(timer)
    }, 28)
    return () => window.clearInterval(timer)
  }, [active, play, visible, reducedMotion, typingTicks, demo.steps.length])

  function select(index: number) {
    if (index === active) return
    setTick(0)
    setActive(index)
  }

  function onKeys(event: KeyboardEvent, index: number) {
    const actions: Record<string, number> = {
      ArrowRight: (index + 1) % demos.length,
      ArrowLeft: (index + demos.length - 1) % demos.length,
      Home: 0,
      End: demos.length - 1,
    }
    const target = actions[event.key]
    if (target === undefined) return
    event.preventDefault()
    select(target)
    tabs.current[target]?.focus()
  }

  return (
    <section className="section shell demo-section" id="demonstracao" ref={panel} aria-labelledby="demo-heading">
      <div className="demo-copy" data-reveal>
        <p className="eyebrow"><Terminal size={15} /> Na prática</p>
        <h2 id="demo-heading">Veja o que pedir <em>e o que o Muse pode entregar.</em></h2>
        <p>Abra uma das abas para ver o pedido, as etapas que o agente pode seguir e a entrega que você deve revisar.</p>
        <a className="text-link" href="#materiais">Ver o que vem no guia <ArrowRight size={17} aria-hidden="true" /></a>
      </div>
      <div className="demo-console">
        <div className="console-top"><span className="console-brand"><MuseMark /> Simulador de tarefas</span><span className="console-indicator"><i /> Demonstração ilustrativa</span></div>
        <div className="demo-tabs" role="tablist" aria-label="Escolha a tarefa">
          {demos.map(({ name, icon: Icon }, index) => (
            <button
              key={name}
              type="button"
              ref={(element) => { tabs.current[index] = element }}
              id={`demo-tab-${index}`}
              role="tab"
              aria-selected={index === active}
              aria-controls={`demo-pane-${index}`}
              tabIndex={index === active ? 0 : -1}
              onClick={() => select(index)}
              onKeyDown={(event) => onKeys(event, index)}
            ><Icon size={15} aria-hidden="true" />{name}</button>
          ))}
        </div>
        {demos.map((task, index) => (
          <div className="demo-pane" key={task.name} role="tabpanel" id={`demo-pane-${index}`} aria-labelledby={`demo-tab-${index}`} tabIndex={0} hidden={index !== active}>
            {index === active && <>
              <div className="demo-prompt">
                <span className="mono">COMANDO DE EXEMPLO</span>
                <p className="sr-only">{demo.prompt}</p>
                <p aria-hidden="true" className="typed-prompt">
                  <span className="prompt-placeholder">{demo.prompt}</span>
                  <span className="prompt-display">
                    {reducedMotion ? demo.prompt : demo.prompt.slice(0, visualChars)}
                    {!reducedMotion && visualChars < demo.prompt.length && <i className="cursor" />}
                  </span>
                </p>
              </div>
              <ol className="demo-steps">
                {demo.steps.map((step, number) => (
                  <li key={step} className={steps > number ? 'step-complete' : tick >= typingTicks && steps === number ? 'step-active' : undefined}>
                    {steps > number ? <Check size={15} aria-hidden="true" /> : <Circle size={12} aria-hidden="true" />}{step}
                  </li>
                ))}
              </ol>
              <div className="demo-deliverable">
                <strong>Entrega esperada</strong>
                <p>{demo.deliverable}</p>
              </div>
              <div className="demo-progress" role="progressbar" aria-label="Progresso da simulação" aria-valuenow={steps} aria-valuemin={0} aria-valuemax={demo.steps.length}><span style={{ width: `${steps / demo.steps.length * 100}%` }} /></div>
              <div className="demo-bottom">
                <span role="status">{finished ? 'Simulação concluída' : 'Preparando a tarefa...'}</span>
                {!reducedMotion && <button type="button" onClick={() => { setTick(0); setPlay(play + 1) }}><RotateCcw size={14} aria-hidden="true" /> Repetir</button>}
              </div>
            </>}
          </div>
        ))}
      </div>
    </section>
  )
}
