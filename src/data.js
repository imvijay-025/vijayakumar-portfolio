const gh = 'https://github.com/imvijay-025'
export const sections = [['intro','Introduction'],['work','Selected Work'],['skills','Capabilities'],['experience','Experience'],['profile','Profile'],['contact','Contact']]
// year: add the real year for each project; it is hidden while empty
export const projects = [
 {name:'Hospital ERP Database Management System',cat:'Database Management',year:'',art:'tables',color:'#b7a6f0',tech:['MySQL','SQL'],url:gh+'/Hospital-ERP-Database',text:'A relational database that organizes hospital operations and manages structured healthcare information through database design and SQL.'},
 {name:'AI Career Copilot',cat:'Generative AI',year:'',art:'orbit',color:'#d4f04a',tech:['HTML','CSS','JavaScript','Gemini API'],url:gh+'/ai-career-copilot-vijayakumar',text:'A career assistant designed to analyze resumes, identify skill gaps and suggest improvements.'},
 {name:'Walmart Sales Analysis Dashboard',cat:'Data Analytics',year:'',art:'bars',color:'#f26a2e',tech:['Power BI','Excel'],url:gh+'/Walmart-Sales-PowerBI-Dashboard',text:'An interactive business intelligence dashboard for exploring sales performance, business metrics and trends.'},
 {name:'SalonCopy.AI',cat:'AI Application / Full Stack',year:'',art:'copy',color:'#f4f1e8',tech:['React','Vite','Node.js','Express','Gemini API'],url:gh+'/SalonCopy.AI',text:'A content platform that helps local businesses create website copy, marketing content and local SEO strategies.'},
 {name:'House Price Prediction',cat:'Machine Learning',year:'',art:'house',color:'#a8c5b5',tech:['Python','Machine Learning','Jupyter Notebook'],url:gh+'/House-Price-Prediction',text:'A machine learning project that uses Python to predict house prices from property data.'}]
export const skills = ['Python','SQL','Power BI','Machine Learning','Generative AI','Prompt Engineering','HTML','CSS','JavaScript']
// start = months after June 2025
export const jobs = [
 ['Pantech E-Learning Pvt. Ltd.','Data Analyst Intern','June – July 2025',0,2],
 ['Future Interns','Prompt Engineering Intern','February – March 2026',8,2],
 ['Arrowstack Technologies','Database Management (SQL) Intern','November – December 2026',17,2],
 ['ApnoAI','AI/ML Intern','December 2026',18,1]]
// image: put the original scan in public/certificates/ and set e.g. 'certificates/tata.jpg'
export const certs = [
 ['GenAI Powered Data Analytics Job Simulation','Forage / Tata','Certificate of Completion','April 1, 2026','certificates/tata.png'],
 ['Build and Deploy RAG with AWS','AWS Student Builder Group at GGSESTC','Certificate of Participation','','certificates/aws-rag.png'],
 ['Foundations of Prompt Engineering','AWS Training & Certification','Completion Certificate','August 30, 2026','certificates/aws-prompt.png'],
 ['Data Analytics Job Simulation','Deloitte / Forage','Certificate of Completion','May 3, 2026','certificates/deloitte.png'],
 ['Getting Started with AI on Jetson Nano','NVIDIA','Certificate of Competency','Issued April 9, 2026','certificates/nvidia.png']]
