// Learning levels describe documented experience, not invented proficiency scores.
const item = (id, name, mark, color, state, description, tags, projectIds = [], credentialIds = []) => ({id,name,mark,color,state,description,tags,projectIds,credentialIds});
export const skillGroups = [
  {name:"Programming",items:[
    item("c","C","C","#8ba9e5","Foundations","Learning syntax, control flow and basic programming patterns.",["Variables","Loops","Functions"]),
    item("cpp","C++","C++","#a494f8","Currently learning","Strengthening programming fundamentals, logic building and independent problem solving through practice.",["Control flow","Functions","Problem solving"]),
    item("python","Python","Py","#f4bc60","Foundations","Completed Python Essentials 1 and 2; continuing to strengthen independent programming practice.",["Syntax","Control flow","Functions"],[],["python-1","python-2"]),
    item("dsa","Data structures & algorithms","DSA","#bba3ff","Currently learning","Practicing core data structures, searching and sorting while developing independent problem-solving confidence.",["Arrays","Stacks","Queues","Search & sort"])
  ]},
  {name:"Web development",items:[
    item("html","HTML","HTML","#ff956f","Foundations","Applying web markup concepts to academic interfaces.",["Semantic structure","Forms"],["campusflow"]),
    item("css","CSS","CSS","#7db6ff","Project exposure","Exploring responsive layouts, styling and interface presentation.",["Layout","Responsive design"],["campusflow"]),
    item("react","React","⚛","#82d6ef","Project exposure","Working with component-based frontends in academic and hackathon projects.",["Components","Frontend UI"],["aspira","campusflow","triageflow","rescuenet"]),
    item("typescript","TypeScript","TS","#84b7ff","Project exposure","Exposure to typed components and frontend project structure through academic development.",["Types","Component interfaces"],["aspira","campusflow","triageflow","rescuenet"])
  ]},
  {name:"Database",items:[
    item("sql","SQL","SQL","#b7a5fb","Foundations","Studying structured data and relational queries.",["Relational data","Queries"],["campusflow"]),
    item("supabase","Supabase","S","#76c6b0","Project exposure","Exploring authentication and data services with Supabase in academic applications.",["Authentication","Database services"],["aspira","campusflow","triageflow"])
  ]},
  {name:"Developer tools",items:[
    item("git","Git","Git","#fb927f","Learning through projects","Practicing version control workflows.",["Commits","Versions"]),
    item("github","GitHub","GH","#c6c7e4","Project exposure","Organizing code repositories and learning collaborative development workflows.",["Repositories","Collaboration"],["aspira","campusflow","triageflow","rescuenet"]),
    item("vite","Vite","V","#f3be66","Project exposure","Using a modern development server and build tool in frontend projects.",["Development server","Build"],["aspira","campusflow"]),
    item("vscode","VS Code","VS","#86b7ff","Project exposure","Using an editor and integrated terminal for everyday development.",["Editor","Terminal"])
  ]},
  {name:"AI & data",items:[
    item("ai","AI fundamentals","AI","#c7a0ff","Course foundations","Studying modern AI concepts, responsible AI fluency and practical applications through courses and a virtual internship.",["AI fluency","Applied AI"],["triageflow"],["modern-ai","apply-ai","ai-framework","ai-students","claude","internship"]),
    item("analytics","Data analytics","DA","#94b9ff","Course foundations","Exploring data analysis concepts and customer review analysis.",["Data analysis","Interpretation"],[],["data-analytics","apply-ai"]),
    item("visualization","Data Visualization","DV","#e2a9f5","Course foundations","Studying how visual representations communicate information.",["Charts","Data presentation"],[],["data-viz"]),
    item("networking","Networking basics","NET","#a9b8ff","Course foundations","Studying network types, protocols and IP addressing.",["Network communication","IP addressing"],[],["networking"])
  ]},
  {name:"Professional",items:[
    item("teamwork","Teamwork","TEAM","#a8c2ff","Academic experience","Collaborating in team projects and hackathon activities.",["Collaboration","Communication"],["aspira","campusflow","triageflow","rescuenet"]),
    item("research","Research","R","#d1b0fa","Academic experience","Contributing to problem identification, literature review and project objectives.",["Research","Problem framing"],["aspira","supplier"]),
    item("documentation","Documentation","DOC","#b3acff","Academic experience","Organizing project concepts, findings and goals into structured documentation.",["Technical communication","Documentation"],["aspira"]),
    item("career","Career development","✧","#f0c77f","Course foundations","Completed IBM SkillsBuild Career Management Essentials.",["Career management"],[],["career"])
  ]}
];
