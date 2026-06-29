import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { profile, stats } from '../data'
import Magnetic from '../components/Magnetic'

const ease = [0.16, 1, 0.3, 1]

const lineUp = {
  hidden: { y: '115%' },
  show: (i) => ({
    y: '0%',
    transition: { duration: 1.1, ease, delay: 0.2 + i * 0.12 },
  }),
}

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (d = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease, delay: d },
  }),
}

export default function Hero({ started }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  })
  const imgY = useTransform(scrollYProgress, [0, 1], ['0%', '16%'])

  const show = started ? 'show' : 'hidden'

  return (
    <section className="hero" id="hero" ref={ref}>
      <div className="hero__halo" aria-hidden="true" />
      <div className="hero__grid-bg" aria-hidden="true" />

      <motion.div
        className="hero__top container"
        variants={fadeUp}
        initial="hidden"
        animate={show}
        custom={0.1}
      >
        <span className="hero__location">{profile.location}</span>
      </motion.div>

      <div className="hero__main container">
        {/* LEFT — identity & intro */}
        <div className="hero__content">
          <h1 className="hero__name">
            <span className="line-mask">
              <motion.span
                className="line-inner"
                variants={lineUp}
                initial="hidden"
                animate={show}
                custom={0}
              >
                Muhammad
              </motion.span>
            </span>
            <span className="line-mask">
              <motion.span
                className="line-inner"
                variants={lineUp}
                initial="hidden"
                animate={show}
                custom={1}
              >
                Usman <em>Yousaf</em>
              </motion.span>
            </span>
          </h1>

          <motion.p
            className="hero__role"
            variants={fadeUp}
            initial="hidden"
            animate={show}
            custom={0.7}
          >
            Sage EM (X3) ERP Specialist — turning complex business needs into enterprise solutions
            that scale.
          </motion.p>

          <motion.p
            className="hero__lede"
            variants={fadeUp}
            initial="hidden"
            animate={show}
            custom={0.85}
          >
            7+ years implementing ERP, CRM &amp; HRMS for organisations across the UAE, Saudi Arabia
            and Pakistan. I translate operations into systems that work.
          </motion.p>

          <motion.div
            className="hero__actions"
            variants={fadeUp}
            initial="hidden"
            animate={show}
            custom={1}
          >
            <Magnetic strength={0.3}>
              <a href="#contact" className="btn btn--primary">
                Start a conversation <span className="arrow">→</span>
              </a>
            </Magnetic>
            <Magnetic strength={0.3}>
              <a
                href={profile.cv}
                download
                className="btn btn--ghost"
                aria-label="Download CV (PDF)"
              >
                Download CV <span className="btn__dl" aria-hidden="true">↓</span>
              </a>
            </Magnetic>
            <a href="#experience" className="hero__text-link">
              View experience <span aria-hidden="true">→</span>
            </a>
          </motion.div>

          <motion.div
            className="hero__stats"
            variants={fadeUp}
            initial="hidden"
            animate={show}
            custom={1.15}
          >
            {stats.map((s) => (
              <div className="hero__stat" key={s.label}>
                <span className="hero__stat-num">{s.num}</span>
                <span className="hero__stat-lbl">{s.label}</span>
              </div>
            ))}
          </motion.div>
        </div>

        {/* RIGHT — portrait */}
        <motion.div
          className="hero__visual"
          initial={{ opacity: 0, y: 40 }}
          animate={started ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 1.1, ease, delay: 0.45 }}
        >
          <motion.div className="hero__frame" style={{ y: imgY }}>
            <div className="hero__frame-accent" aria-hidden="true" />
            <div className="hero__photo">
              <img src={profile.portrait} alt={profile.name} />
            </div>
            <span className="hero__badge">
              <span className="hero__badge-dot" />
              Manager — ERP, HRMS &amp; CRM
            </span>
          </motion.div>
        </motion.div>
      </div>

      <div className="hero__scroll container" aria-hidden="true">
        <span>Scroll to explore</span>
        <span className="hero__scroll-line" />
      </div>
    </section>
  )
}
