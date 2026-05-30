import React, { useState } from 'react'
import { motion } from 'framer-motion'
import './Roadmap.css'

const TABS = [
  { id: 'intro', label: 'Introduction' },
  { id: 'foundation', label: 'Core Foundation' },
  { id: 'vlsi', label: 'VLSI Design' },
  { id: 'embedded', label: 'Embedded Systems' },
  { id: 'communication', label: 'Communication' },
  { id: 'antenna', label: 'Antenna Engineering' },
  { id: 'rf', label: 'RF & Microwave' },
  { id: 'dsp', label: 'DSP' },
  { id: 'satellite', label: 'Satellite Comm' },
  { id: 'ieee', label: 'IEEE' },
  { id: 'tools', label: 'Software & Tools' },
  { id: 'career', label: 'Career & Salary' },
]

const Roadmap = () => {
  const [activeTab, setActiveTab] = useState('intro')

  const renderTabContent = () => {
    switch (activeTab) {
      /* ───────────────────────── INTRO ───────────────────────── */
      case 'intro':
        return (
          <>
            <div className="chapter-title">Introduction to ECE</div>
            <div className="chapter-subtitle">
              Electronics and Communication Engineering — the discipline that powers the modern world.
            </div>

            <div className="roadmap-grid two-col">
              <motion.div className="roadmap-card" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4 }}>
                <div className="card-icon">⚡</div>
                <div className="card-title">What is ECE?</div>
                <div className="card-description">
                  ECE is a multidisciplinary engineering branch dealing with design, development, testing, and manufacturing of electronic devices, communication systems, embedded systems, semiconductor chips, wireless networks, and intelligent automation.
                </div>
              </motion.div>

              <motion.div className="roadmap-card" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: 0.1 }}>
                <div className="card-icon">🌐</div>
                <div className="card-title">Modern Applications</div>
                <div className="card-tags">
                  {['Smartphones', 'Satellites', '5G Networks', 'AI Chips', 'Medical Devices', 'Drones', 'Robotics', 'IoT Systems', 'Automotive Electronics', 'Defense Systems'].map((t) => (
                    <span className="tag" key={t}>{t}</span>
                  ))}
                </div>
              </motion.div>
            </div>
          </>
        )

      /* ───────────────────── FOUNDATION ──────────────────────── */
      case 'foundation':
        return (
          <>
            <div className="chapter-title">Core ECE Foundation</div>
            <div className="chapter-subtitle">Master these fundamentals before choosing any specialization.</div>

            <div className="roadmap-grid three-col">
              <motion.div className="roadmap-card" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4 }}>
                <div className="card-icon">📐</div>
                <div className="card-title">Mathematics</div>
                <div className="card-description">The backbone of every ECE domain.</div>
                <div className="card-tags">
                  {['Calculus', 'Differential Equations', 'Linear Algebra', 'Probability', 'Statistics', 'Complex Variables', 'Fourier Analysis'].map((t) => (
                    <span className="tag" key={t}>{t}</span>
                  ))}
                </div>
              </motion.div>

              <motion.div className="roadmap-card" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: 0.1 }}>
                <div className="card-icon">🔬</div>
                <div className="card-title">Electronics</div>
                <div className="card-description">Understanding semiconductor physics and devices.</div>
                <div className="card-tags">
                  {['Semiconductor Physics', 'Diodes', 'Transistors', 'MOSFETs', 'CMOS'].map((t) => (
                    <span className="tag purple" key={t}>{t}</span>
                  ))}
                </div>
                <div className="card-resources">
                  <span className="resources-label">Resources:</span> Neso Academy, All About Electronics, NPTEL
                </div>
              </motion.div>

              <motion.div className="roadmap-card" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: 0.2 }}>
                <div className="card-icon">💻</div>
                <div className="card-title">Programming</div>
                <div className="card-description">Essential languages for ECE applications.</div>
                <div className="card-tags">
                  {['C', 'C++', 'Python'].map((t) => (
                    <span className="tag green" key={t}>{t}</span>
                  ))}
                </div>
                <div className="card-note">Used in: Embedded Systems, AI Hardware, Signal Processing, Automation</div>
              </motion.div>
            </div>
          </>
        )

      /* ─────────────────────── VLSI ─────────────────────────── */
      case 'vlsi':
        return (
          <>
            <div className="chapter-title">VLSI Design Roadmap</div>
            <div className="chapter-subtitle">From logic gates to billion-transistor chips — the highest-paying ECE domain.</div>

            <div className="steps-list">
              {[
                { num: 1, title: 'Digital Electronics', desc: 'Logic Gates, K-Maps, Sequential Circuits' },
                { num: 2, title: 'HDL Languages', desc: 'Verilog, SystemVerilog, VHDL' },
                { num: 3, title: 'RTL Design', desc: 'Projects: UART, ALU, Processor Design' },
                { num: 4, title: 'Verification', desc: 'UVM, Assertions, Functional Verification' },
                { num: 5, title: 'Physical Design', desc: 'Placement, Routing, CTS, STA' },
              ].map((s) => (
                <motion.div className="step-item" key={s.num} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.35, delay: s.num * 0.08 }}>
                  <div className="step-number">{s.num}</div>
                  <div className="step-content">
                    <div className="step-title">{s.title}</div>
                    <div className="step-desc">{s.desc}</div>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="roadmap-grid two-col">
              <motion.div className="roadmap-card" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4 }}>
                <div className="card-icon">🏢</div>
                <div className="card-title">Top Companies</div>
                <div className="card-tags">
                  {['Intel', 'AMD', 'NVIDIA', 'Qualcomm', 'Samsung', 'TSMC'].map((t) => (
                    <span className="tag amber" key={t}>{t}</span>
                  ))}
                </div>
              </motion.div>

              <motion.div className="roadmap-card" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: 0.1 }}>
                <div className="card-icon">🛠️</div>
                <div className="card-title">Software</div>
                <div className="card-tags">
                  {['Cadence Innovus', 'Synopsys ICC2', 'Cadence Virtuoso', 'Xilinx Vivado'].map((t) => (
                    <span className="tag purple" key={t}>{t}</span>
                  ))}
                </div>
              </motion.div>
            </div>
          </>
        )

      /* ───────────────────── EMBEDDED ───────────────────────── */
      case 'embedded':
        return (
          <>
            <div className="chapter-title">Embedded Systems Roadmap</div>
            <div className="chapter-subtitle">Program the hardware that runs the real world.</div>

            <div className="steps-list">
              {[
                { num: 1, title: 'C Programming & Data Structures', desc: 'Foundation of all embedded development' },
                { num: 2, title: 'Microcontrollers', desc: '8051, AVR, PIC, STM32' },
                { num: 3, title: 'Communication Protocols', desc: 'UART, SPI, I2C, CAN' },
                { num: 4, title: 'RTOS', desc: 'FreeRTOS, Zephyr — real-time operating systems' },
              ].map((s) => (
                <motion.div className="step-item" key={s.num} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.35, delay: s.num * 0.08 }}>
                  <div className="step-number">{s.num}</div>
                  <div className="step-content">
                    <div className="step-title">{s.title}</div>
                    <div className="step-desc">{s.desc}</div>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="roadmap-grid two-col">
              <motion.div className="roadmap-card" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4 }}>
                <div className="card-icon">🚀</div>
                <div className="card-title">Project Ideas</div>
                <div className="card-tags">
                  {['Home Automation', 'Smart Meter', 'Drone Controller', 'Weather Station', 'Line Follower Robot'].map((t) => (
                    <span className="tag green" key={t}>{t}</span>
                  ))}
                </div>
              </motion.div>

              <motion.div className="roadmap-card" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: 0.1 }}>
                <div className="card-icon">🛠️</div>
                <div className="card-title">Tools</div>
                <div className="card-tags">
                  {['STM32CubeIDE', 'Keil µVision', 'Arduino IDE', 'PlatformIO'].map((t) => (
                    <span className="tag purple" key={t}>{t}</span>
                  ))}
                </div>
              </motion.div>
            </div>
          </>
        )

      /* ──────────────────── COMMUNICATION ───────────────────── */
      case 'communication':
        return (
          <>
            <div className="chapter-title">Communication Engineering</div>
            <div className="chapter-subtitle">From analog signals to 6G — the science of information transfer.</div>

            <div className="roadmap-grid three-col">
              <motion.div className="roadmap-card" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4 }}>
                <div className="card-icon">📡</div>
                <div className="card-title">Fundamentals</div>
                <div className="card-tags">
                  {['Analog Communication', 'Digital Communication', 'Information Theory'].map((t) => (
                    <span className="tag" key={t}>{t}</span>
                  ))}
                </div>
              </motion.div>

              <motion.div className="roadmap-card" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: 0.1 }}>
                <div className="card-icon">🌍</div>
                <div className="card-title">Advanced Topics</div>
                <div className="card-tags">
                  {['Wireless Communication', 'Optical Communication', 'Mobile Communication'].map((t) => (
                    <span className="tag purple" key={t}>{t}</span>
                  ))}
                </div>
              </motion.div>

              <motion.div className="roadmap-card" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: 0.2 }}>
                <div className="card-icon">🔮</div>
                <div className="card-title">Modern Technologies</div>
                <div className="card-tags">
                  {['4G LTE', '5G NR', '6G Research', 'mmWave', 'Massive MIMO'].map((t) => (
                    <span className="tag green" key={t}>{t}</span>
                  ))}
                </div>
              </motion.div>
            </div>

            <div className="roadmap-grid one-col">
              <motion.div className="roadmap-card" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4 }}>
                <div className="card-icon">🛠️</div>
                <div className="card-title">Tools</div>
                <div className="card-tags">
                  {['MATLAB', 'Simulink', 'GNU Radio', 'LabVIEW'].map((t) => (
                    <span className="tag amber" key={t}>{t}</span>
                  ))}
                </div>
              </motion.div>
            </div>
          </>
        )

      /* ─────────────────────── ANTENNA ──────────────────────── */
      case 'antenna':
        return (
          <>
            <div className="chapter-title">Antenna Engineering</div>
            <div className="chapter-subtitle">Design structures that transmit and receive electromagnetic waves.</div>

            <div className="steps-list">
              {[
                { num: 1, title: 'Prerequisites', desc: 'Engineering Math, EM Field Theory, Communication Systems' },
                { num: 2, title: 'Beginner', desc: 'Radiation Patterns, Gain, Directivity, Polarization' },
                { num: 3, title: 'Intermediate', desc: 'Dipole, Monopole, and Loop Antennas' },
                { num: 4, title: 'Advanced', desc: 'Microstrip, Phased Array, MIMO, Smart Antennas' },
              ].map((s) => (
                <motion.div className="step-item" key={s.num} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.35, delay: s.num * 0.08 }}>
                  <div className="step-number">{s.num}</div>
                  <div className="step-content">
                    <div className="step-title">{s.title}</div>
                    <div className="step-desc">{s.desc}</div>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="roadmap-grid three-col">
              <motion.div className="roadmap-card" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4 }}>
                <div className="card-icon">🛠️</div>
                <div className="card-title">Simulation Software</div>
                <div className="card-tags">
                  {['HFSS', 'CST Studio Suite', 'FEKO'].map((t) => (
                    <span className="tag purple" key={t}>{t}</span>
                  ))}
                </div>
              </motion.div>

              <motion.div className="roadmap-card" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: 0.1 }}>
                <div className="card-icon">💼</div>
                <div className="card-title">Career Roles</div>
                <div className="card-tags">
                  {['Antenna Design Engineer', 'RF Engineer', 'Satellite Engineer'].map((t) => (
                    <span className="tag amber" key={t}>{t}</span>
                  ))}
                </div>
              </motion.div>

              <motion.div className="roadmap-card" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: 0.2 }}>
                <div className="card-icon">🚀</div>
                <div className="card-title">Projects</div>
                <div className="card-tags">
                  {['Dipole Antenna Design', 'Patch Antenna for WiFi', '5G MIMO Antenna'].map((t) => (
                    <span className="tag green" key={t}>{t}</span>
                  ))}
                </div>
              </motion.div>
            </div>
          </>
        )

      /* ──────────────────── RF & MICROWAVE ──────────────────── */
      case 'rf':
        return (
          <>
            <div className="chapter-title">RF &amp; Microwave Engineering</div>
            <div className="chapter-subtitle">Radio frequency circuits operating from MHz to GHz.</div>

            <div className="steps-list">
              {[
                { num: 1, title: 'Foundation', desc: 'Transmission Lines, Smith Charts, Waveguides' },
                { num: 2, title: 'Intermediate', desc: 'Microwave Networks, RF Amplifiers, Oscillators' },
                { num: 3, title: 'Advanced', desc: 'Radar Systems, Satellite Comm, RFIC Design' },
              ].map((s) => (
                <motion.div className="step-item" key={s.num} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.35, delay: s.num * 0.08 }}>
                  <div className="step-number">{s.num}</div>
                  <div className="step-content">
                    <div className="step-title">{s.title}</div>
                    <div className="step-desc">{s.desc}</div>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="roadmap-grid three-col">
              <motion.div className="roadmap-card" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4 }}>
                <div className="card-icon">🛠️</div>
                <div className="card-title">Software</div>
                <div className="card-tags">
                  {['HFSS', 'CST Studio', 'ADS'].map((t) => (
                    <span className="tag purple" key={t}>{t}</span>
                  ))}
                </div>
              </motion.div>

              <motion.div className="roadmap-card" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: 0.1 }}>
                <div className="card-icon">🚀</div>
                <div className="card-title">Projects</div>
                <div className="card-tags">
                  {['RF Power Amplifier', 'Radar Simulation', 'Microwave Filter Design'].map((t) => (
                    <span className="tag green" key={t}>{t}</span>
                  ))}
                </div>
              </motion.div>

              <motion.div className="roadmap-card" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: 0.2 }}>
                <div className="card-icon">🏢</div>
                <div className="card-title">Organizations</div>
                <div className="card-tags">
                  {['ISRO', 'DRDO', 'Defense Labs', 'Qualcomm'].map((t) => (
                    <span className="tag amber" key={t}>{t}</span>
                  ))}
                </div>
              </motion.div>
            </div>
          </>
        )

      /* ─────────────────────── DSP ──────────────────────────── */
      case 'dsp':
        return (
          <>
            <div className="chapter-title">Digital Signal Processing</div>
            <div className="chapter-subtitle">Transform, analyze, and manipulate signals digitally.</div>

            <div className="roadmap-grid three-col">
              <motion.div className="roadmap-card" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4 }}>
                <div className="card-icon">📊</div>
                <div className="card-title">Core Topics</div>
                <div className="card-tags">
                  {['Signals & Systems', 'Fourier Transform', 'Z Transform', 'DFT/FFT', 'Filter Design'].map((t) => (
                    <span className="tag" key={t}>{t}</span>
                  ))}
                </div>
              </motion.div>

              <motion.div className="roadmap-card" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: 0.1 }}>
                <div className="card-icon">🛠️</div>
                <div className="card-title">Tools</div>
                <div className="card-tags">
                  {['MATLAB', 'Python (SciPy/NumPy)', 'Octave'].map((t) => (
                    <span className="tag purple" key={t}>{t}</span>
                  ))}
                </div>
              </motion.div>

              <motion.div className="roadmap-card" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: 0.2 }}>
                <div className="card-icon">🚀</div>
                <div className="card-title">Projects</div>
                <div className="card-tags">
                  {['Audio Processing', 'Image Enhancement', 'ECG Signal Analysis', 'Noise Cancellation', 'Speech Recognition'].map((t) => (
                    <span className="tag green" key={t}>{t}</span>
                  ))}
                </div>
              </motion.div>
            </div>
          </>
        )

      /* ──────────────────── SATELLITE ───────────────────────── */
      case 'satellite':
        return (
          <>
            <div className="chapter-title">Satellite Communication</div>
            <div className="chapter-subtitle">Connecting the world from orbit.</div>

            <div className="roadmap-grid three-col">
              <motion.div className="roadmap-card" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4 }}>
                <div className="card-icon">🛰️</div>
                <div className="card-title">Core Topics</div>
                <div className="card-tags">
                  {['Orbital Mechanics', 'Link Budget Analysis', 'Satellite Networks', 'Earth Station Design'].map((t) => (
                    <span className="tag" key={t}>{t}</span>
                  ))}
                </div>
              </motion.div>

              <motion.div className="roadmap-card" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: 0.1 }}>
                <div className="card-icon">🌍</div>
                <div className="card-title">Applications</div>
                <div className="card-tags">
                  {['GPS', 'Weather Forecasting', 'Broadcasting', 'Remote Sensing', 'Internet from Space'].map((t) => (
                    <span className="tag green" key={t}>{t}</span>
                  ))}
                </div>
              </motion.div>

              <motion.div className="roadmap-card" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: 0.2 }}>
                <div className="card-icon">🏢</div>
                <div className="card-title">Organizations</div>
                <div className="card-tags">
                  {['ISRO', 'NASA', 'ESA', 'SpaceX', 'OneWeb'].map((t) => (
                    <span className="tag amber" key={t}>{t}</span>
                  ))}
                </div>
              </motion.div>
            </div>
          </>
        )

      /* ─────────────────────── IEEE ─────────────────────────── */
      case 'ieee':
        return (
          <>
            <div className="chapter-title">IEEE &amp; Research</div>
            <div className="chapter-subtitle">The world&#39;s largest technical professional organization.</div>

            <div className="steps-list">
              {[
                { num: 1, title: 'Year 1', desc: 'Join IEEE Student Branch, attend workshops' },
                { num: 2, title: 'Year 2', desc: 'Read IEEE papers on Xplore, participate in events' },
                { num: 3, title: 'Year 3', desc: 'Publish mini research papers, join societies' },
                { num: 4, title: 'Year 4', desc: 'Present at conferences, build research portfolio' },
              ].map((s) => (
                <motion.div className="step-item" key={s.num} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.35, delay: s.num * 0.08 }}>
                  <div className="step-number">{s.num}</div>
                  <div className="step-content">
                    <div className="step-title">{s.title}</div>
                    <div className="step-desc">{s.desc}</div>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="roadmap-grid one-col">
              <motion.div className="roadmap-card" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4 }}>
                <div className="card-icon">🔬</div>
                <div className="card-title">Key IEEE Societies for ECE</div>
                <div className="card-tags">
                  {['Communications', 'Microwave Theory', 'Antennas & Propagation', 'Signal Processing', 'Robotics & Automation', 'Electron Devices', 'Solid-State Circuits'].map((t) => (
                    <span className="tag" key={t}>{t}</span>
                  ))}
                </div>
              </motion.div>
            </div>
          </>
        )

      /* ─────────────────────── TOOLS ────────────────────────── */
      case 'tools':
        return (
          <>
            <div className="chapter-title">Software &amp; Tools</div>
            <div className="chapter-subtitle">Essential software for every ECE engineer.</div>

            <div className="roadmap-grid two-col">
              <motion.div className="roadmap-card" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4 }}>
                <div className="card-icon">⚡</div>
                <div className="card-title">Circuit Simulation</div>
                <div className="card-tags">
                  {['LTSpice', 'Multisim', 'Proteus'].map((t) => (
                    <span className="tag" key={t}>{t}</span>
                  ))}
                </div>
              </motion.div>

              <motion.div className="roadmap-card" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: 0.05 }}>
                <div className="card-icon">🔧</div>
                <div className="card-title">PCB Design</div>
                <div className="card-tags">
                  {['KiCad', 'Altium Designer', 'Eagle'].map((t) => (
                    <span className="tag purple" key={t}>{t}</span>
                  ))}
                </div>
              </motion.div>

              <motion.div className="roadmap-card" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: 0.1 }}>
                <div className="card-icon">💻</div>
                <div className="card-title">Embedded IDEs</div>
                <div className="card-tags">
                  {['STM32CubeIDE', 'Keil µVision', 'Arduino IDE'].map((t) => (
                    <span className="tag green" key={t}>{t}</span>
                  ))}
                </div>
              </motion.div>

              <motion.div className="roadmap-card" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: 0.15 }}>
                <div className="card-icon">📊</div>
                <div className="card-title">Signal Processing</div>
                <div className="card-tags">
                  {['MATLAB', 'Simulink', 'Python'].map((t) => (
                    <span className="tag amber" key={t}>{t}</span>
                  ))}
                </div>
              </motion.div>

              <motion.div className="roadmap-card" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: 0.2 }}>
                <div className="card-icon">📡</div>
                <div className="card-title">RF &amp; Antenna</div>
                <div className="card-tags">
                  {['HFSS', 'CST Studio', 'ADS'].map((t) => (
                    <span className="tag" key={t}>{t}</span>
                  ))}
                </div>
              </motion.div>

              <motion.div className="roadmap-card" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: 0.25 }}>
                <div className="card-icon">🔬</div>
                <div className="card-title">VLSI</div>
                <div className="card-tags">
                  {['Cadence', 'Synopsys', 'Xilinx Vivado'].map((t) => (
                    <span className="tag purple" key={t}>{t}</span>
                  ))}
                </div>
              </motion.div>
            </div>
          </>
        )

      /* ──────────────────── CAREER ──────────────────────────── */
      case 'career':
        return (
          <>
            <div className="chapter-title">Career &amp; Domain Rankings</div>
            <div className="chapter-subtitle">2026–2035 outlook for ECE graduates.</div>

            <div className="roadmap-grid two-col">
              <motion.div className="roadmap-card" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4 }}>
                <div className="card-icon">💰</div>
                <div className="card-title">Highest Salary</div>
                <ol className="ranking-list">
                  <li><span className="tag amber">VLSI Design</span></li>
                  <li><span className="tag amber">Semiconductor Engineering</span></li>
                  <li><span className="tag amber">AI Hardware</span></li>
                </ol>
              </motion.div>

              <motion.div className="roadmap-card" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: 0.1 }}>
                <div className="card-icon">📈</div>
                <div className="card-title">Highest Demand</div>
                <ol className="ranking-list">
                  <li><span className="tag green">Embedded Systems</span></li>
                  <li><span className="tag green">Semiconductor Industry</span></li>
                  <li><span className="tag green">IoT</span></li>
                </ol>
              </motion.div>

              <motion.div className="roadmap-card" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: 0.2 }}>
                <div className="card-icon">🔬</div>
                <div className="card-title">Research-Oriented</div>
                <ol className="ranking-list">
                  <li><span className="tag">Antenna Engineering</span></li>
                  <li><span className="tag">RF &amp; Microwave</span></li>
                  <li><span className="tag">DSP</span></li>
                </ol>
              </motion.div>

              <motion.div className="roadmap-card" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: 0.3 }}>
                <div className="card-icon">🏛️</div>
                <div className="card-title">Government Sector</div>
                <ol className="ranking-list">
                  <li><span className="tag purple">Communication Engineering</span></li>
                  <li><span className="tag purple">RF Engineering</span></li>
                  <li><span className="tag purple">Satellite Communication</span></li>
                </ol>
              </motion.div>
            </div>

            <div className="roadmap-grid one-col">
              <motion.div className="roadmap-card full-width" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4 }}>
                <div className="card-icon">🔮</div>
                <div className="card-title">Future Technologies (2026–2035)</div>
                <div className="card-tags">
                  {['AI Hardware', '6G Communication', 'Quantum Electronics', 'Advanced Semiconductor Design'].map((t) => (
                    <span className="tag" key={t}>{t}</span>
                  ))}
                </div>
              </motion.div>
            </div>

            <div className="roadmap-grid one-col">
              <motion.div className="roadmap-card full-width recommendation-card" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4 }}>
                <div className="card-icon">💡</div>
                <div className="card-title">Final Recommendation</div>
                <div className="card-description">
                  Build strong foundations in Mathematics, Electronics, Programming, and Communication Systems first. Then specialize in one or two domains such as VLSI, Embedded Systems, RF Engineering, Antenna Design, or Semiconductor Technology. Complement technical skills with IEEE participation, research publications, internships, and practical projects to maximize career opportunities.
                </div>
              </motion.div>
            </div>
          </>
        )

      default:
        return null
    }
  }

  return (
    <section className="roadmap" id="roadmap">
      <motion.div
        className="roadmap-header"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <h2>ECE Master <span style={{ color: '#00C8FF' }}>Roadmap</span></h2>
        <p>Your complete guide from beginner to expert — every domain, every tool, every career path.</p>
      </motion.div>

      <div className="tab-bar">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            className={`tab-btn${activeTab === tab.id ? ' active' : ''}`}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <motion.div
        className="tab-content"
        key={activeTab}
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
      >
        {renderTabContent()}
      </motion.div>
    </section>
  )
}

export default Roadmap
