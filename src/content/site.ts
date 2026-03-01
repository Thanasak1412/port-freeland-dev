// src/content/site.ts

export type ContentDictionary = typeof englishContent

const englishContent = {
  nav: {
    about: "About",
    projects: "Projects",
    contact: "Contact",
    services: "Services",
  },
  hero: {
    title: "Building Digital Experiences That Matter",
    subtitle: "Senior Full-Stack Developer specializing in modern web technologies, scalable architecture, and intuitive user interfaces.",
    ctaPrimary: "View Projects",
    ctaSecondary: "Contact Me",
    scroll: "Scroll for more",
    statusOriginal: "Available for new projects",
  },
  services: {
    title: "Services",
    subtitle: "What I bring to the table",
    webApp: {
      title: "Web Application Development",
      desc: "Full-cycle development of complex web applications using React, Next.js, and Node.js.",
    },
    mobile: {
      title: "Mobile App Development",
      desc: "Cross-platform mobile applications built with React Native or Flutter.",
    },
    consulting: {
      title: "Architecture Consulting",
      desc: "Helping teams design scalable systems and choose the right technology stack.",
    },
    uiux: {
        title: "UI/UX Design Implementation",
        desc: "Pixel-perfect implementation of designs with attention to accessibility and performance.",
    }
  },
  projects: {
    title: "Featured Projects",
    subtitle: "A selection of my recent work",
    viewCaseStudy: "View Case Study",
    allProjects: "View All Projects",
  },
  about: {
    title: "About Me",
    subtitle: "My Engineering Journey",
    intro: "I'm a passionate developer with over 5 years of experience in building digital products. I love solving complex problems and learning new technologies.",
    cta: "Learn More About Me",
  },
  contact: {
    title: "Let's Build Something Great Together",
    subtitle: "Whether you’re looking to build a new product, or improve an existing one, I’m here to help. Reach out and I’ll get back to you within 24 hours.",
    emailMe: "Email Me",
    orVerify: "or verify my",
    form: {
      title: "Send a Message",
      desc: "Fill out the form below and I'll get back to you shortly.",
      name: "Name",
      namePlaceholder: "Your name",
      email: "Email",
      emailPlaceholder: "m@example.com",
      message: "Message",
      messagePlaceholder: "What can I help you with?",
      submit: "Send Message",
    },
  },
  footer: {
    rights: "All rights reserved.",
    builtWith: "Built with Next.js & Tailwind CSS",
  },
}

const thaiContent: ContentDictionary = {
  nav: {
    about: "เกี่ยวกับ",
    projects: "ผลงาน",
    contact: "ติดต่อ",
    services: "บริการ",
  },
  hero: {
    title: "สร้างสรรค์ประสบการณ์ดิจิทัลที่มีความหมาย",
    subtitle: "นักพัฒนา Full-Stack อาวุโส เชี่ยวชาญเทคโนโลยีเว็บสมัยใหม่ สถาปัตยกรรมที่รองรับการขยายตัว และอินเทอร์เฟซที่ใช้งานง่าย",
    ctaPrimary: "ดูผลงานเลือกสรร",
    ctaSecondary: "ติดต่อสอบถาม",
    scroll: "เลื่อนเพื่อดูเพิ่มเติม",
    statusOriginal: "พร้อมรับงานโปรเจกต์ใหม่",
  },
  services: {
    title: "บริการ",
    subtitle: "สิ่งที่ผมสามารถช่วยคุณได้",
    webApp: {
      title: "พัฒนาเว็บแอปพลิเคชัน",
      desc: "พัฒนาเว็บแอปพลิเคชันครบวงจรด้วย React, Next.js และ Node.js",
    },
    mobile: {
      title: "พัฒนาแอปพลิเคชันมือถือ",
      desc: "แอปพลิเคชันมือถือข้ามแพลตฟอร์มด้วย React Native หรือ Flutter",
    },
    consulting: {
      title: "ที่ปรึกษาสถาปัตยกรรมซอฟต์แวร์",
      desc: "ช่วยทีมออกแบบระบบที่รองรับการขยายตัวและเลือกใช้เทคโนโลยีที่เหมาะสม",
    },
    uiux: {
      title: "ติดตั้งและพัฒนา UI/UX",
      desc: "เปลี่ยนดีไซน์ให้เป็นโค้ดที่สมบูรณ์แบบ ใส่ใจเรื่องการเข้าถึงและประสิทธิภาพ",
    }
  },
  projects: {
    title: "ผลงานเด่น",
    subtitle: "ผลงานล่าสุดที่คัดสรรมา",
    viewCaseStudy: "ดูกรณีศึกษา",
    allProjects: "ดูผลงานทั้งหมด",
  },
  about: {
    title: "เกี่ยวกับฉัน",
    subtitle: "เส้นทางการเป็นวิศวกรซอฟต์แวร์",
    intro: "ผมเป็นนักพัฒนาที่มีความหลงใหลและมีประสบการณ์กว่า 5 ปีในการสร้างสรรค์ผลิตภัณฑ์ดิจิทัล ผมรักการแก้ปัญหาที่ซับซ้อนและการเรียนรู้เทคโนโลยีใหม่ๆ",
    cta: "รู้จักฉันให้มากขึ้น",
  },
  contact: {
    title: "มาร่วมสร้างสรรค์สิ่งดีๆ ด้วยกัน",
    subtitle: "ไม่ว่าคุณจะต้องการสร้างผลิตภัณฑ์ใหม่ หรือปรับปรุงสิ่งที่มีอยู่แล้ว ผมพร้อมช่วยเสมอ ติดต่อมาได้เลยและผมจะตอบกลับภายใน 24 ชั่วโมง",
    emailMe: "ส่งอีเมลหาฉัน",
    orVerify: "หรือตรวจสอบ",
    form: {
      title: "ส่งข้อความ",
      desc: "กรอกแบบฟอร์มด้านล่างและผมจะติดต่อกลับโดยเร็วที่สุด",
      name: "ชื่อ",
      namePlaceholder: "ชื่อของคุณ",
      email: "อีเมล",
      emailPlaceholder: "m@example.com",
      message: "ข้อความ",
      messagePlaceholder: "มีอะไรให้ผมช่วยไหม?",
      submit: "ส่งข้อความ",
    },
  },
  footer: {
    rights: "สงวนลิขสิทธิ์",
    builtWith: "สร้างด้วย Next.js และ Tailwind CSS",
  },
}

export const content = {
  en: englishContent,
  th: thaiContent,
}
