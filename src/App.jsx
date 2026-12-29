import { useEffect, useRef, useState } from 'react'
import { motion, MotionConfig, useMotionValue, useReducedMotion, useSpring, useScroll } from 'framer-motion'
import { ArrowUpRight, Github, Linkedin, Mail, Plus, X } from 'lucide-react'
import Art from './Art'
import { sections, projects, skills, jobs, certs } from './data'

const out = { target:'_blank', rel:'noopener noreferrer' }
const resumeUrl = `${import.meta.env.BASE_URL}resume.pdf`
const Title = ({ children }) => <motion.h2 initial={{clipPath:'inset(0 100% 0 0)'}} whileInView={{clipPath:'inset(0 0% 0 0)'}} viewport={{once:true}} transition={{duration:.8}}>{children}</motion.h2>
const capabilityDescriptions = {
  Python:'Used in my House Price Prediction project.',
  'Machine Learning':'Applied to predicting house prices in my House Price Prediction project.',
  'Prompt Engineering':'Used in SalonCopy.AI to shape the instructions behind its generated website copy, marketing content and local SEO strategies.'
}

function Cursor() {
  const x = useMotionValue(-100), y = useMotionValue(-100)
  const sx = useSpring(x,{stiffness:500,damping:40}), sy = useSpring(y,{stiffness:500,damping:40})
  useEffect(() => {
    const move = e => { x.set(e.clientX); y.set(e.clientY) }
    addEventListener('pointermove', move); return () => removeEventListener('pointermove', move)
  }, [])
  return <motion.div className="cursor" style={{x:sx,y:sy}} aria-hidden />
}

function Nav() {
  const [active,setActive] = useState('intro'), [open,setOpen] = useState(false)
  const { scrollYProgress } = useScroll()
  useEffect(() => {
    const o = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && setActive(e.target.id)), {rootMargin:'-45% 0px -50%'})
    sections.forEach(([id]) => o.observe(document.getElementById(id))); return () => o.disconnect()
  }, [])
  return <nav className={open?'nav open':'nav'} aria-label="Sections">
    <motion.i className="progress" style={{scaleX:scrollYProgress}}/>
    <button onClick={()=>setOpen(!open)} aria-expanded={open}>{sections.find(s=>s[0]===active)[1]} {open?<X size={18}/>:<Plus size={18}/>}</button>
    <ul>{sections.map(([id,label])=><li key={id}><a href={'#'+id} aria-current={active===id?'true':undefined} onClick={()=>setOpen(false)}><span>{label}</span></a></li>)}</ul>
  </nav>
}

function Network() {
  const x = useSpring(0), y = useSpring(0)
  const pts = [[60,80,'data'],[250,40,'models'],[330,210,'apps'],[130,250,'queries'],[200,150,'']]
  return <svg className="network" viewBox="0 0 400 300" role="img" aria-label="Connected data, models, applications and queries"
    onPointerMove={e=>{const r=e.currentTarget.getBoundingClientRect(); x.set((e.clientX-r.left-r.width/2)/10); y.set((e.clientY-r.top-r.height/2)/10)}}
    onPointerLeave={()=>{x.set(0);y.set(0)}}>
    {pts.slice(0,4).map(([a,b],i)=><motion.path key={i} d={`M${a} ${b}H200V150`} initial={{pathLength:0}} animate={{pathLength:1}} transition={{delay:.3+i*.15,duration:1}}/>)}
    <motion.g style={{x,y}}><rect x="175" y="125" width="50" height="50" transform="rotate(45 200 150)"/></motion.g>
    {pts.slice(0,4).map(([a,b,t])=><g key={t}><circle cx={a} cy={b} r="9"/><text x={a+14} y={b-10}>{t}</text></g>)}
  </svg>
}

function Work() {
  const [on,setOn] = useState(0)
  return <div className="hall">{projects.map((p,i)=><article id={`project-${i}`} key={p.name} className={on===i?'room on':'room'} style={{'--c':p.color}}
      onPointerEnter={e=>e.pointerType==='mouse'&&setOn(i)}>
    <button className="roomHead" onClick={()=>setOn(i)} onFocus={()=>setOn(i)} aria-expanded={on===i}>
      <span className="meta">{p.cat}{p.year&&`, ${p.year}`}</span><Plus className="plus"/><h3>{p.name}</h3></button>
    <Art type={p.art}/>
    <div className="detail"><p>{p.text}</p><p className="tech">{p.tech.join(', ')}</p>
      <a className="btn" href={p.url} {...out}>View Project <ArrowUpRight size={18}/></a></div>
  </article>)}</div>
}

function Skills() {
  const [s,setS] = useState('SQL')
  const reduceMotion = useReducedMotion()
  const groups = [
    { name:'Data', skills:skills.slice(0,3) },
    { name:'AI', skills:skills.slice(3,6) },
    { name:'Web', skills:skills.slice(6,9) }
  ]
  const rows = {
    hidden:{},
    visible:{transition:{staggerChildren:reduceMotion?0:.1}}
  }
  const row = {
    hidden:{opacity:0,y:reduceMotion?0:18},
    visible:{opacity:1,y:0,transition:{duration:reduceMotion?0:.45,ease:'easeOut'}}
  }
  const relatedProjects = skill => projects.reduce((matches,project,index) => {
    const listed = project.tech.includes(skill) ||
      (skill==='SQL' && project.tech.includes('MySQL')) ||
      (skill==='Generative AI' && project.cat==='Generative AI') ||
      (skill==='Prompt Engineering' && project.name==='SalonCopy.AI')
    if (listed) matches.push({project,index})
    return matches
  },[])
  return <motion.div className="capability-list" variants={rows} initial={reduceMotion?false:'hidden'} whileInView="visible" viewport={{once:true,amount:.15}}>
    {groups.map(group=><motion.div className="capability-row" key={group.name} variants={row}>
      <h3 className="capability-group">{group.name}</h3>
      <div className="capability-content">
        <div className="capability-skills" role="group" aria-label={`${group.name} skills`}>
          {group.skills.map(skill=><motion.button className="capability-skill" key={skill} aria-pressed={s===skill}
            animate={{opacity:s===skill?1:.68}} transition={{duration:reduceMotion?0:.3,ease:'easeOut'}}
            onClick={()=>setS(skill)} onFocus={()=>setS(skill)}
            onPointerEnter={event=>event.pointerType==='mouse'&&setS(skill)}>
            {skill}{s===skill&&<motion.span className="capability-marker" layoutId="capability-marker" transition={{duration:reduceMotion?0:.5,ease:'easeOut'}} aria-hidden/>}
          </motion.button>)}
        </div>
        <div className="capability-projects" aria-live="polite">
          {group.skills.includes(s) ? (() => {
            const related = relatedProjects(s)
            return <>
              {capabilityDescriptions[s]&&<p className="capability-description">{capabilityDescriptions[s]}</p>}
              {related.map(({project,index})=><a className="capability-project" href={`#project-${index}`} key={project.name} title={project.name} style={{'--project-color':project.color}}>
                <span className="project-swatch" aria-hidden/><span className="project-name">{project.name}</span>
              </a>)}
              {!related.length&&!capabilityDescriptions[s]&&<p>No listed project uses {s} yet.</p>}
            </>
          })() : null}
        </div>
      </div>
    </motion.div>)}
  </motion.div>
}

function Certs() {
  const [c,setC] = useState(null), ref = useRef()
  useEffect(()=>{ if(c) ref.current.showModal() },[c])
  return <><ul className="certs">{certs.map(k=><li key={k[0]}><b>{k[0]}</b><span>{k[1]}</span><span>{k[3]}</span><button className="view" onClick={()=>setC(k)} aria-label={`View ${k[0]} certificate`}>View</button></li>)}</ul>
    <dialog ref={ref} onClose={()=>setC(null)} onClick={e=>e.target===ref.current&&ref.current.close()}>{c&&<div>
      <button className="close" onClick={()=>ref.current.close()} aria-label="Close"><X/></button>
      {c[4]&&<img src={c[4]} alt={`${c[0]} certificate`}/>}<h3>{c[0]}</h3><p>{c[1]}<br/>{c[2]}{c[3]&&<><br/>{c[3]}</>}</p></div>}</dialog></>
}

function ResumeDialog({ open, onClose, dialogRef }) {
  useEffect(() => {
    if (open && !dialogRef.current.open) dialogRef.current.showModal()
  }, [open, dialogRef])

  return <dialog className="resumeDialog" ref={dialogRef} aria-labelledby="resume-title"
    onClose={onClose} onClick={e=>e.target===dialogRef.current&&dialogRef.current.close()}>
    <div className="resumeDialogHead"><h2 id="resume-title">Resume</h2>
      <button className="close" onClick={()=>dialogRef.current.close()} aria-label="Close resume"><X/></button></div>
    <iframe src={resumeUrl} title="Resume PDF preview"/>
    <div className="resumeDialogActions">
      <a className="btn" href={resumeUrl} download="Vijayakumar_A_Resume.pdf">Download</a>
      <a className="btn btnSecondary" href={resumeUrl} {...out}>Open in new tab <ArrowUpRight size={18}/></a>
    </div>
  </dialog>
}

export default function App() {
  const [resumeOpen, setResumeOpen] = useState(false)
  const resumeDialog = useRef(null)
  const viewResume = () => {
    if (window.matchMedia('(max-width: 860px)').matches) {
      window.open(resumeUrl, '_blank', 'noopener,noreferrer')
      return
    }
    setResumeOpen(true)
  }

  return <MotionConfig reducedMotion="user"><Cursor/><Nav/>
    <motion.div className="curtain" initial={{scaleY:1}} animate={{scaleY:0}} transition={{duration:.7,ease:[.8,0,.2,1]}}/>
    <main>
      <section id="intro"><h1 aria-label="Vijayakumar A">{['Vijaya','kumar    A'].map((w,i)=><span key={w} aria-hidden><motion.span initial={{y:'110%'}} animate={{y:0}} transition={{delay:.35+i*.12,duration:.8,ease:[.2,.8,.2,1]}}>{w}</motion.span></span>)}</h1>
        <div className="introRow"><div><p className="role">AI &amp; Data Science | Developer | AI Innovator</p><p>Building intelligent solutions through data, technology, and experimentation.</p>
          <div className="introActions"><a className="btn" href="#work">Explore the work</a><button className="btn btnSecondary" onClick={viewResume}>View Resume</button></div>
        </div><Network/></div></section>
      <section id="work"><Title>Selected work</Title><Work/></section>
      <section id="skills"><Title>Capabilities</Title><Skills/></section>
      <section id="experience"><Title>Experience</Title><p>Remote internships, June 2025 to December 2026.</p>
        <ol className="time">{jobs.map(([org,role,date,start,len])=><li key={org}><div><h3>{org}</h3><p>{role}<br/>{date}, remote</p></div>
          <div className="track"><motion.i style={{left:`${start/19*100}%`,width:`${len/19*100}%`}} initial={{scaleX:0}} whileInView={{scaleX:1}} viewport={{once:true}}/></div></li>)}</ol></section>
      <section id="profile"><Title>Profile</Title><div className="story">
        <img className="photo" src="photo.jpg" alt="Portrait of Vijayakumar A" width="1448" height="1086" loading="lazy"/><div><p className="lead">I’m Vijayakumar, a final-year student who likes finding out how data can become something people use.</p>
        <div><p>I’m studying B.Tech in Artificial Intelligence and Data Science at Achariya College of Engineering Technology. My projects span database design, dashboards and Gemini-powered applications.</p><p>My interests are data analytics, artificial intelligence, machine learning, generative AI and software development.</p></div>
        <button className="btn btnSecondary" onClick={viewResume}>View Resume</button>
        </div><p className="cgpa"><strong>8.5</strong>CGPA out of 10</p></div><h3>Certifications</h3><Certs/></section>
      <section id="contact"><Title>Have an idea worth building? Let’s connect.</Title><div className="contacts">
        <a href="mailto:vijayakumar29a@gmail.com"><Mail/>Email me</a>
        <a href="https://www.linkedin.com/in/vijayakumar-a-4b0221291" {...out}><Linkedin/>LinkedIn</a>
        <a href="https://github.com/imvijay-025" {...out}><Github/>GitHub</a></div></section>
    </main><ResumeDialog open={resumeOpen} onClose={()=>setResumeOpen(false)} dialogRef={resumeDialog}/></MotionConfig>
}
